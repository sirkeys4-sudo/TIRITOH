import { StudentRecord, EngagementHistoryItem, StudentAlertRecord } from '../types/toh';

/**
 * Builds chronological engagement history for a student from their record & explicit logs
 */
export const buildStudentEngagementHistory = (
  student: StudentRecord,
  customLogs: EngagementHistoryItem[] = []
): EngagementHistoryItem[] => {
  const events: EngagementHistoryItem[] = [];

  // 1. Initial Intake & Registration Event
  events.push({
    id: `ev-intake-${student.id}`,
    studentId: student.id,
    timestamp: student.createdAt || '2026-08-01',
    type: 'status_change',
    title: 'Candidate Onboarded via Intake Portal',
    description: `Registered with ${student.currentLevel} standing at ${student.schoolName} (${student.courseDepartment}). Initial intent: ${student.opportunityInterests.slice(0, 2).join(', ')}.`,
    actor: 'System Automation',
    badge: 'Intake'
  });

  // 2. 70-Point Diagnostic Assessment
  events.push({
    id: `ev-diag-${student.id}`,
    studentId: student.id,
    timestamp: student.createdAt || '2026-08-01',
    type: 'diagnostic_evaluated',
    title: `70-Point Diagnostic Evaluated: ${student.totalScore}/70 (Tier ${student.tier})`,
    description: `CV Quality: ${student.scores.cvQuality}/10, Communication: ${student.scores.communication}/10, Portfolio: ${student.scores.portfolio}/10, Experience: ${student.scores.experience}/10.`,
    actor: 'Diagnostic Engine',
    badge: `Tier ${student.tier}`
  });

  // 3. Track Assignment
  events.push({
    id: `ev-track-${student.id}`,
    studentId: student.id,
    timestamp: student.createdAt || '2026-08-02',
    type: 'track_assigned',
    title: `Assigned to ${student.assignedTrack} Track`,
    description: `Allocated to lead supervisor: ${student.assignedStaff}. Pathway: ${student.canPayPreparation ? 'Paid Pathway' : 'Free / Scholarship'}.`,
    actor: student.assignedStaff,
    badge: student.assignedTrack
  });

  // 4. Services Booked & Completed
  if (student.servicesUsed && student.servicesUsed.length > 0) {
    student.servicesUsed.forEach((svc, index) => {
      events.push({
        id: `ev-svc-${student.id}-${index}`,
        studentId: student.id,
        timestamp: student.updatedAt || '2026-08-05',
        type: 'service_completed',
        title: `Service Delivered: ${svc}`,
        description: `Preparation deliverable finalized and verified for ATS alignment and partner standards.`,
        actor: student.assignedStaff,
        badge: 'Delivered'
      });
    });
  }

  // 5. Active In-Progress Services
  if (student.activeServices && student.activeServices.length > 0) {
    student.activeServices.forEach((svc) => {
      events.push({
        id: `ev-actsvc-${svc.id}`,
        studentId: student.id,
        timestamp: student.updatedAt || '2026-08-10',
        type: 'service_booked',
        title: `Active Preparation: ${svc.name}`,
        description: svc.notes || `Ongoing transformation module in ${svc.track} Track. Completed: ${svc.completed ? 'Yes' : 'In Progress'}.`,
        actor: svc.assignedCoach || student.assignedStaff,
        badge: svc.completed ? 'Completed' : 'In Progress'
      });
    });
  }

  // 6. Opportunity Applications & Packets Dispatched
  if (student.opportunitiesApplied && student.opportunitiesApplied.length > 0) {
    student.opportunitiesApplied.forEach((opp, index) => {
      events.push({
        id: `ev-opp-${student.id}-${index}`,
        studentId: student.id,
        timestamp: student.updatedAt || '2026-08-12',
        type: 'packet_sent',
        title: `Application Packet Routed: ${opp}`,
        description: `Verified candidate dossier and SOP excerpt transmitted to partner selection committee.`,
        actor: 'Partner Matching Engine',
        badge: 'Dispatched'
      });
    });
  }

  // 7. Staff Operational Notes
  if (student.operationalNotes && student.operationalNotes.trim().length > 0) {
    events.push({
      id: `ev-notes-${student.id}`,
      studentId: student.id,
      timestamp: student.updatedAt || '2026-08-14',
      type: 'staff_note',
      title: 'Supervisor Advisory Log',
      description: student.operationalNotes,
      actor: student.assignedStaff,
      badge: 'Internal Note'
    });
  }

  // 8. Add any custom live staff logs
  const studentCustomLogs = customLogs.filter(l => l.studentId === student.id);
  const combined = [...events, ...studentCustomLogs];

  // Sort descending by timestamp / sequence
  return combined.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

/**
 * Evaluates automated operational alerts for a student
 */
export const evaluateStudentAlerts = (student: StudentRecord): StudentAlertRecord[] => {
  const alerts: StudentAlertRecord[] = [];
  const today = new Date('2026-08-17'); // Platform date

  // 1. Low Readiness Score Alert (< 35 points / Tier 1 or Tier 2)
  if (student.totalScore < 35 || student.tier === 'T1' || student.tier === 'T2') {
    alerts.push({
      id: `alt-score-${student.id}`,
      studentId: student.id,
      studentName: student.fullName,
      alertType: 'low_readiness_score',
      title: `Low Readiness Diagnostic (${student.totalScore}/70 - ${student.tier})`,
      message: `Candidate score is below 35-point threshold. Requires urgent foundational CV overhaul & communication coaching before partner submission.`,
      severity: student.totalScore <= 20 ? 'critical' : 'warning',
      triggeredAt: student.updatedAt || '2026-08-15',
      thresholdValue: `${student.totalScore}/70`,
      actionRecommended: 'Assign ₦12,000 CV ATS Optimization & assign to Foundation Track'
    });
  }

  // 2. Application Packet Delayed Beyond 5 Days Alert
  if (student.status === 'Under Review' || student.status === 'Needs Preparation') {
    const updatedDate = new Date(student.updatedAt || student.createdAt || '2026-08-01');
    const diffTime = Math.abs(today.getTime() - updatedDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays >= 5) {
      alerts.push({
        id: `alt-delay-${student.id}`,
        studentId: student.id,
        studentName: student.fullName,
        alertType: 'packet_delayed',
        title: `Packet Review Stalled (${diffDays} Days Active)`,
        message: `Candidate has remained in '${student.status}' for ${diffDays} days without track advancement or partner dispatch.`,
        severity: diffDays >= 10 ? 'critical' : 'warning',
        triggeredAt: student.updatedAt,
        thresholdValue: `${diffDays} days (> 5 day limit)`,
        actionRecommended: 'Escalate to Admissions Coach for expedited triage or partner packet compile.'
      });
    }
  }

  // 3. Fast Track Missing CV
  if (student.interestedInFastTrack && (!student.hasCv || !student.cvUrl)) {
    alerts.push({
      id: `alt-cv-${student.id}`,
      studentId: student.id,
      studentName: student.fullName,
      alertType: 'urgent_action',
      title: 'Fast-Track Missing CV Dossier',
      message: 'Candidate requested Elite Fast-Track but has not uploaded a verified CV document.',
      severity: 'critical',
      triggeredAt: student.updatedAt,
      actionRecommended: 'Send automated WhatsApp upload link.'
    });
  }

  return alerts;
};
