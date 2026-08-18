import { StudentRecord, EngagementHistoryItem } from '../types/toh';

export interface EmailDraft {
  subject: string;
  templateName: string;
  recipientEmail: string;
  body: string;
  category: 'approval' | 'needs_info' | 'preparation_invite' | 'packet_dispatched' | 'rejection';
}

/**
 * Generates ready-to-copy templated email drafts based on student lifecycle status,
 * scores, and recent engagement history.
 */
export function generateStudentEmailDraft(
  student: StudentRecord,
  historyLogs?: EngagementHistoryItem[],
  staffName: string = 'Admissions Director'
): EmailDraft[] {
  const firstName = (student.fullName || 'Candidate').split(' ')[0];
  const recentAction = historyLogs && historyLogs.length > 0 
    ? historyLogs[0].title 
    : '70-Point Readiness Intake Completed';

  const drafts: EmailDraft[] = [];

  // 1. Application Approved / Qualified for Submission
  if (student.status === 'Qualified' || student.totalScore >= 51) {
    drafts.push({
      templateName: 'Application Approved & Verified (Tier 4/5)',
      category: 'approval',
      recipientEmail: student.email,
      subject: `[TIRI TOH] Congratulatory Notification: You are Verified for Global Partner Opportunities! (ID: ${student.id})`,
      body: `Dear ${firstName},

I am pleased to inform you that your evaluation through the TIRI Opportunity Hub (TOH) 70-Point Diagnostic Standard has been verified by the Admissions Board.

Your Evaluation Summary:
• Candidate ID: ${student.id}
• Verified Readiness Score: ${student.totalScore}/70 Points
• Classification: Tier ${student.tier} Candidate
• Target Disciplines: ${(student.opportunityInterests || []).join(', ') || 'Global Opportunities'}

Next Steps:
Our Admissions & Placement Council is preparing your official Candidate Submission Dossier to be matched with upcoming fellowship, scholarship, and corporate partner deadlines. 

Please review your profile details and ensure your portfolio/CV links remain current:
CV File on Record: ${student.hasCv ? 'Verified on Record' : 'Pending upload'}

Warm regards,

${staffName}
Admissions & Transformation Council
TIRI Opportunity Hub (TOH)
verify@tiri.io • https://toh.tiri.io`
    });
  }

  // 2. Action Required / Need More Info or CV Update
  drafts.push({
    templateName: 'Action Required: Additional Documentation / Missing Credentials',
    category: 'needs_info',
    recipientEmail: student.email,
    subject: `[Action Required] Incomplete Assessment Dossier for ${student.fullName} (ID: ${student.id})`,
    body: `Dear ${firstName},

Thank you for completing your intake evaluation with the TIRI Opportunity Hub. 

During our initial triage (${recentAction}), our admissions coaches noted a few missing details required to finalize your 70-Point Diagnostic Dossier:

1. Updated ATS-Optimized CV / Resume (PDF)
2. Verified LinkedIn Profile URL & Digital Footprint
3. Statement of Purpose (SOP) or Career Objectives Brief

To ensure we can accurately route you to available scholarship and internship slots without delay, please reply directly to this email with the requested items or update your profile through the TOH portal:

Candidate ID: ${student.id}
Current Status: ${student.status}
Assigned Lead: ${student.assignedStaff}

Best regards,

${staffName}
Admissions Operations
TIRI Opportunity Hub
verify@tiri.io`
  });

  // 3. Preparation Track Invitation / ₦12,000 CV Package Recommendation
  if (student.status === 'Needs Preparation' || student.status === 'In Preparation' || student.totalScore < 51) {
    drafts.push({
      templateName: 'Preparation Track Enrollment & CV Upgrade Invitation',
      category: 'preparation_invite',
      recipientEmail: student.email,
      subject: `[TIRI TOH] Strategy & Preparation Plan to Elevate Your Candidate Tier (Score: ${student.totalScore}/70)`,
      body: `Dear ${firstName},

We reviewed your intake profile for the 2026 TIRI Candidate Cohort. Your current diagnostic score stands at ${student.totalScore}/70 (Tier ${student.tier}).

To unlock competitive fully-funded international scholarships (Mastercard Foundation, Chevening, Rhodes) and global remote fellowships, our benchmarking data demonstrates that elevating your CV quality and portfolio from Tier ${student.tier} to Tier 4/5 dramatically increases partner shortlisting.

Recommended Transformation Pathway:
• Assigned Track: ${student.assignedTrack} Track
• Recommended Service: ₦12,000 CV & ATS Alignment Package (Includes 1-on-1 coach overhaul, quantifiable impact metric rewriting, and ATS keyword tailoring)

You can view available preparation modules and schedule your optimization session on our portal:
Portal: https://toh.tiri.io/#portal=student&tab=services-catalog

We look forward to accelerating your global journey!

Sincerely,

${staffName}
Transformation & Career Readiness Lead
TIRI Opportunity Hub`
    });
  }

  // 4. Partner Dossier Dispatched Notification
  if (student.status === 'Submitted' || (student.opportunitiesApplied && student.opportunitiesApplied.length > 0)) {
    const oppName = student.opportunitiesApplied[0] || 'Target Global Partner';
    drafts.push({
      templateName: 'Partner Submission Dispatched Confirmation',
      category: 'packet_dispatched',
      recipientEmail: student.email,
      subject: `[TIRI TOH] Candidate Dossier Dispatched to ${oppName}`,
      body: `Dear ${firstName},

Great news! Your official TIRI Candidate Submission Packet has been finalized and formally submitted to the admissions review board for:

Opportunity: ${oppName}
Readiness Score on Record: ${student.totalScore}/70 Points (Tier ${student.tier})
Submission Date: ${new Date().toISOString().split('T')[0]}

What to Expect:
Partner selection teams typically review dossiers within 5 to 10 working days. If shortlisted for interviews, our team will conduct a complimentary Mock Interview & Partner Prep briefing with you.

You can monitor your live pipeline status at any time:
https://toh.tiri.io/#portal=student&tab=track-status

Best of luck!

${staffName}
Partner Placement Operations
TIRI Opportunity Hub`
    });
  }

  return drafts;
}
