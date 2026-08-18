export type ReadinessTierCode = 'T1' | 'T2' | 'T3' | 'T4' | 'T5';

export interface ReadinessTierInfo {
  code: ReadinessTierCode;
  name: string;
  minScore: number;
  maxScore: number;
  description: string;
  badgeColor: string;
  textColor: string;
  bgLight: string;
  borderLight: string;
}

export const READINESS_TIERS: Record<ReadinessTierCode, ReadinessTierInfo> = {
  T1: {
    code: 'T1',
    name: 'Unprepared',
    minScore: 0,
    maxScore: 20,
    description: 'Requires full foundational intervention across CV, profile, and communication.',
    badgeColor: 'bg-rose-500 text-white',
    textColor: 'text-rose-700',
    bgLight: 'bg-rose-50',
    borderLight: 'border-rose-200',
  },
  T2: {
    code: 'T2',
    name: 'Developing',
    minScore: 21,
    maxScore: 35,
    description: 'Basic foundation present; needs structured coaching and core optimization.',
    badgeColor: 'bg-amber-500 text-white',
    textColor: 'text-amber-700',
    bgLight: 'bg-amber-50',
    borderLight: 'border-amber-200',
  },
  T3: {
    code: 'T3',
    name: 'Application-Ready',
    minScore: 36,
    maxScore: 50,
    description: 'Solid profile ready for standard regional and institutional applications.',
    badgeColor: 'bg-emerald-500 text-white',
    textColor: 'text-emerald-700',
    bgLight: 'bg-emerald-50',
    borderLight: 'border-emerald-200',
  },
  T4: {
    code: 'T4',
    name: 'Competitive',
    minScore: 51,
    maxScore: 60,
    description: 'High-performing candidate with strong portfolio, experience, and articulation.',
    badgeColor: 'bg-sky-500 text-white',
    textColor: 'text-sky-700',
    bgLight: 'bg-sky-50',
    borderLight: 'border-sky-200',
  },
  T5: {
    code: 'T5',
    name: 'Elite Candidate',
    minScore: 61,
    maxScore: 70,
    description: 'Top 5% profile with exceptional proof, leadership, and tier-1 partner readiness.',
    badgeColor: 'bg-indigo-600 text-white',
    textColor: 'text-indigo-700',
    bgLight: 'bg-indigo-50',
    borderLight: 'border-indigo-200',
  },
};

export type StudentStatus = 
  | 'New Lead'
  | 'Under Review'
  | 'Needs Preparation'
  | 'In Preparation'
  | 'Qualified'
  | 'Submitted'
  | 'Successful'
  | 'Alumni';

export interface ScoreDimensions {
  cvQuality: number;          // max 10
  communication: number;      // max 10
  linkedInPresence: number;   // max 10
  experience: number;         // max 10
  portfolio: number;          // max 10
  professionalism: number;    // max 10
  responsiveness: number;     // max 10
}

export type OpportunityInterest = 
  | 'Scholarships'
  | 'Internships'
  | 'Remote Jobs'
  | 'Study Abroad'
  | 'Relocation Opportunities'
  | 'Tech Opportunities'
  | 'Research Opportunities'
  | 'Graduate Programs';

export type CareerInterest = 
  | 'Software Engineering'
  | 'Data Analytics'
  | 'Product Design'
  | 'Research'
  | 'Healthcare'
  | 'Finance'
  | 'Engineering'
  | 'AI / ML'
  | 'Cybersecurity';

export type PreparationTrack = 'Foundation' | 'Intermediate' | 'Advanced';

export interface PreparationService {
  id: string;
  name: string;
  track: PreparationTrack;
  category: string;
  completed: boolean;
  notes?: string;
  assignedCoach?: string;
}

export interface StudentRecord {
  id: string; // e.g. TOH-2026-001
  fullName: string;
  gender: 'Male' | 'Female' | 'Non-Binary' | 'Prefer not to say';
  ageRange: '18-21' | '22-25' | '26-30' | '31+';
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  state: string;
  country: string;
  
  // Section 2: Education Data
  schoolName: string;
  courseDepartment: string;
  currentLevel: '100L' | '200L' | '300L' | '400L' | '500L' | 'Graduate' | 'Masters' | 'PhD';
  graduationYear: string;
  cgpaRange?: string;

  // Section 3 & 4: Opportunities & Careers
  opportunityInterests: OpportunityInterest[];
  careerInterests: CareerInterest[];

  // Section 5: Readiness Assessment Inputs
  hasCv: boolean;
  cvUrl?: string;
  linkedInUrl?: string;
  portfolioUrl?: string;
  hasInternshipExperience: boolean;
  hasLeadershipExperience: boolean;
  hasVolunteerExperience: boolean;
  communicationConfidence: number; // 1-10

  // Section 6: Funding Capacity
  canPayPreparation: boolean;
  preferFreeOnly: boolean;
  interestedInFastTrack: boolean;

  // Section 7: Commitment Filter
  whyInterested: string;
  longTermGoals: string;
  weeklyCommitmentHours: number;

  // Internal CRM Intelligence
  status: StudentStatus;
  scores: ScoreDimensions;
  totalScore: number;
  tier: ReadinessTierCode;
  assignedStaff: string;
  assignedTrack: PreparationTrack;
  servicesUsed: string[];
  activeServices: PreparationService[];
  opportunitiesApplied: string[];
  operationalNotes: string;
  createdAt: string;
  updatedAt: string;
  avatarUrl?: string;

  // Partner dossier specifics
  sopExcerpt?: string;
  keySkills: string[];
  opportunityFitReasoning?: string;
}

export interface PartnerOpportunity {
  id: string;
  partnerName: string;
  category: 'Tech Enterprise' | 'Global Fellowship' | 'Ivy / Russell Scholarship' | 'Venture Lab' | 'Research Institute';
  roleOrProgram: string;
  location: string;
  minTierRequired: ReadinessTierCode;
  deadline: string;
  slotsAvailable: number;
  activeCandidatesCount: number;
  description: string;
  requirements: string[];
  packetFormat: string;
}

export interface CandidateSubmissionPacket {
  id: string;
  studentId: string;
  studentName: string;
  opportunityId: string;
  opportunityName: string;
  partnerName: string;
  submissionDate: string;
  status: 'Draft' | 'Sent to Partner' | 'Interview Scheduled' | 'Offer Extended' | 'Accepted' | 'Declined';
  profileSummary: string;
  readinessTier: ReadinessTierCode;
  readinessScore: number;
  scoreBreakdownNotes: string;
  relevantSkills: string[];
  opportunityFitReasoning: string;
  cvDossierUrl: string;
  sopText: string;
  partnerFeedback?: string;
}

export interface SuccessProofRecord {
  id: string;
  studentId: string;
  studentName: string;
  photoUrl: string;
  opportunityWon: string;
  organization: string;
  category: OpportunityInterest;
  awardValueOrComp?: string;
  preparationServicesUsed: string[];
  timelineWeeks: number;
  initialTier: ReadinessTierCode;
  finalTier: ReadinessTierCode;
  initialScore: number;
  finalScore: number;
  testimonial: string;
  beforeCvHighlights: string;
  afterCvHighlights: string;
  acceptanceProofSnippet: string;
  proofType: 'Acceptance Letter' | 'Visa Approval' | 'Contract Offer' | 'Fellowship Grant';
  verificationDate: string;
  featured: boolean;
}

export interface BuildWeekMilestone {
  week: number;
  title: string;
  phaseName: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  progressPercentage: number;
  deliverables: {
    name: string;
    completed: boolean;
    description: string;
  }[];
}

export interface MonetizationServiceItem {
  id: string;
  name: string;
  priceNgn: number;
  priceFormatted: string;
  deliverables: string[];
  track: PreparationTrack;
  recommendedFor: string;
  popular?: boolean;
}

export interface InternalOpportunityUpload {
  id: string;
  title: string;
  partnerName: string;
  category: OpportunityInterest;
  rewardValue: string;
  minTierRequired: ReadinessTierCode;
  targetDisciplines: string[];
  deadline: string;
  slotsAvailable: number;
  description: string;
  applicationLink: string;
  packetRequirements: string[];
  status: 'Open' | 'Dispatched' | 'Closing Soon' | 'Archived';
  createdAt: string;
}

export type TohPlatformMode = 'public' | 'internal';

export type StaffRole = 
  | 'Director' 
  | 'Transformation Lead' 
  | 'Admissions Coach' 
  | 'Operations Admin';

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  department: string;
  avatarUrl?: string;
  status: 'Active' | 'Pending Invite';
  joinedAt: string;
  lastLoginAt?: string;
  permissions: string[];
}

export interface StaffInvitation {
  id: string;
  email: string;
  role: StaffRole;
  inviteCode: string;
  invitedBy: string;
  invitedAt: string;
  expiresAt: string;
  status: 'Pending' | 'Accepted' | 'Revoked';
  directLink: string;
}

export type EngagementEventType = 
  | 'status_change'
  | 'diagnostic_evaluated'
  | 'track_assigned'
  | 'service_booked'
  | 'service_completed'
  | 'opportunity_applied'
  | 'packet_sent'
  | 'staff_note'
  | 'alert_triggered';

export interface EngagementHistoryItem {
  id: string;
  studentId: string;
  timestamp: string;
  type: EngagementEventType;
  title: string;
  description: string;
  actor: string;
  badge?: string;
  metadata?: Record<string, any>;
}

export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface StudentAlertRecord {
  id: string;
  studentId: string;
  studentName: string;
  alertType: 'low_readiness_score' | 'packet_delayed' | 'stalled_preparation' | 'urgent_action';
  title: string;
  message: string;
  severity: AlertSeverity;
  triggeredAt: string;
  thresholdValue?: string | number;
  actionRecommended: string;
  resolved?: boolean;
}

export type PublicPlatformTab = 
  | 'explore'
  | 'apply-intake'
  | 'diagnostic-test'
  | 'services-catalog'
  | 'track-status'
  | 'success-proof';

export type TohNavigationTab = 
  | 'overview'
  | 'analytics'
  | 'staff-daily-log'
  | 'intake'
  | 'scoring'
  | 'preparation'
  | 'crm'
  | 'opportunities-workspace'
  | 'partner-packets'
  | 'proof-system'
  | 'database-portal'
  | 'build-roadmap';
