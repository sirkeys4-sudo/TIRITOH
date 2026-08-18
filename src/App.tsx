import React, { useState } from 'react';
import { 
  TohPlatformMode,
  PublicPlatformTab,
  TohNavigationTab, 
  StudentRecord, 
  PartnerOpportunity, 
  CandidateSubmissionPacket, 
  SuccessProofRecord, 
  BuildWeekMilestone,
  ScoreDimensions,
  StudentStatus,
  PreparationTrack,
  ReadinessTierCode,
  InternalOpportunityUpload,
  MonetizationServiceItem,
  StaffUser,
  StaffInvitation,
  StaffRole,
  EngagementHistoryItem
} from './types/toh';
import { 
  INITIAL_STUDENTS, 
  INITIAL_PARTNERS, 
  INITIAL_SUBMISSION_PACKETS, 
  INITIAL_SUCCESS_PROOF, 
  BUILD_ROADMAP_MILESTONES,
  INITIAL_INTERNAL_OPPORTUNITIES,
  MONETIZATION_CATALOG
} from './data/tohData';
import { 
  INITIAL_STAFF_MEMBERS, 
  INITIAL_STAFF_INVITATIONS 
} from './data/staffData';

// Public Student Platform Components
import { TohPublicNavbar } from './components/public/TohPublicNavbar';
import { TohPublicExploreView } from './components/public/TohPublicExploreView';
import { TohPublicDiagnosticView } from './components/public/TohPublicDiagnosticView';
import { TohPublicServicesView } from './components/public/TohPublicServicesView';
import { TohPublicApplicationTrackerView } from './components/public/TohPublicApplicationTrackerView';
import { TohPublicProofView } from './components/public/TohPublicProofView';

// Internal Workspace Components
import { TohSidebar } from './components/layout/TohSidebar';
import { TohNavbar } from './components/layout/TohNavbar';
import { TohOverviewView } from './components/overview/TohOverviewView';
import { TohIntakeFormView } from './components/intake/TohIntakeFormView';
import { ReadinessScoringView } from './components/scoring/ReadinessScoringView';
import { PreparationWorkflowView } from './components/preparation/PreparationWorkflowView';
import { StudentCrmView } from './components/crm/StudentCrmView';
import { PartnerSubmissionView } from './components/partners/PartnerSubmissionView';
import { SuccessProofEngineView } from './components/proof/SuccessProofEngineView';
import { InternalOpportunitiesWorkspaceView } from './components/opportunities/InternalOpportunitiesWorkspaceView';
import { BackendDatabasePortalView } from './components/database/BackendDatabasePortalView';
import { PerformanceAnalyticsView } from './components/analytics/PerformanceAnalyticsView';
import { TohCopilotDrawer } from './components/copilot/TohCopilotDrawer';
import { TohSearchModal } from './components/common/TohSearchModal';
import { StaffAuthModal } from './components/auth/StaffAuthModal';
import { StaffInviteManagerModal } from './components/auth/StaffInviteManagerModal';
import { StaffDailyCheckInModal } from './components/staff/StaffDailyCheckInModal';
import { StaffDailyLogView } from './components/staff/StaffDailyLogView';
import { KeyboardShortcutsHelpModal } from './components/common/KeyboardShortcutsHelpModal';
import { INITIAL_STAFF_CHECKINS, StaffCheckInLog } from './data/staffCheckIns';

import { 
  MessageSquare, 
  Sparkles, 
  HelpCircle, 
  Globe2, 
  Lock, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Mail,
  PhoneCall,
  UserPlus
} from 'lucide-react';

export default function App() {
  // Platform Separation State: 'public' for Student Platform, 'internal' for TOH Ops Workspace
  const [platformMode, setPlatformMode] = useState<TohPlatformMode>('public');
  const [publicTab, setPublicTab] = useState<PublicPlatformTab>('explore');
  const [activeInternalTab, setActiveInternalTab] = useState<TohNavigationTab>('overview');

  // Staff Authentication & Role-Based Access Control
  const [staffMembers, setStaffMembers] = useState<StaffUser[]>(INITIAL_STAFF_MEMBERS);
  const [staffInvitations, setStaffInvitations] = useState<StaffInvitation[]>(INITIAL_STAFF_INVITATIONS);
  const [authenticatedStaff, setAuthenticatedStaff] = useState<StaffUser | null>(INITIAL_STAFF_MEMBERS[0]);
  const [isStaffAuthModalOpen, setIsStaffAuthModalOpen] = useState<boolean>(false);
  const [isStaffInviteManagerOpen, setIsStaffInviteManagerOpen] = useState<boolean>(false);

  // Core Data Store
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [partners, setPartners] = useState<PartnerOpportunity[]>(INITIAL_PARTNERS);
  const [internalOpportunities, setInternalOpportunities] = useState<InternalOpportunityUpload[]>(INITIAL_INTERNAL_OPPORTUNITIES);
  const [packets, setPackets] = useState<CandidateSubmissionPacket[]>(INITIAL_SUBMISSION_PACKETS);
  const [proofs, setProofs] = useState<SuccessProofRecord[]>(INITIAL_SUCCESS_PROOF);
  const [monetizationCatalog, setMonetizationCatalog] = useState<MonetizationServiceItem[]>(MONETIZATION_CATALOG);
  const [roadmap, setRoadmap] = useState<BuildWeekMilestone[]>(BUILD_ROADMAP_MILESTONES);
  const [customHistoryLogs, setCustomHistoryLogs] = useState<EngagementHistoryItem[]>([]);
  const [staffCheckIns, setStaffCheckIns] = useState<StaffCheckInLog[]>(INITIAL_STAFF_CHECKINS);

  // Selected Entities
  const [selectedStudentId, setSelectedStudentId] = useState<string>(INITIAL_STUDENTS[0]?.id || '');
  const [preSelectedOpportunity, setPreSelectedOpportunity] = useState<string>('');
  const [preSelectedService, setPreSelectedService] = useState<string>('');

  // Modals & Drawers
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);
  const [copilotInitialPrompt, setCopilotInitialPrompt] = useState<string>('');
  const [isCheckInOpen, setIsCheckInOpen] = useState<boolean>(false);
  const [isShortcutsHelpOpen, setIsShortcutsHelpOpen] = useState<boolean>(false);

  // URL Hash Sync for dedicated Student vs Admin portal links
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '';
      if (hash.includes('portal=internal') || hash.includes('portal=admin') || hash.includes('view=admin')) {
        if (!authenticatedStaff) {
          setIsStaffAuthModalOpen(true);
        }
        setPlatformMode('internal');
      } else if (hash.includes('portal=student') || hash.includes('portal=public') || hash.includes('view=student')) {
        setPlatformMode('public');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [authenticatedStaff]);

  // Global Keyboard Shortcuts (N for new intake, S for search/CRM, H for help, D for daily standup, C for copilot, 1-6 for system routing)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is focused inside an input, textarea, select, or contenteditable
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      // Modifier key combinations (e.g. Cmd+K or Ctrl+K for search)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
        return;
      }

      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsCopilotOpen(false);
        setIsCheckInOpen(false);
        setIsShortcutsHelpOpen(false);
        setIsStaffAuthModalOpen(false);
        setIsStaffInviteManagerOpen(false);
        return;
      }

      // Only execute single-key shortcuts when no modifier is pressed
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      const key = e.key.toUpperCase();

      if (key === 'N') {
        e.preventDefault();
        if (platformMode !== 'internal') setPlatformMode('internal');
        setActiveInternalTab('intake');
      } else if (key === 'S') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (key === 'H') {
        e.preventDefault();
        setIsShortcutsHelpOpen(prev => !prev);
      } else if (key === 'D') {
        e.preventDefault();
        setIsCheckInOpen(prev => !prev);
      } else if (key === 'C') {
        e.preventDefault();
        setIsCopilotOpen(prev => !prev);
      } else if (key === '1') {
        if (platformMode === 'internal') setActiveInternalTab('overview');
      } else if (key === '2') {
        if (platformMode === 'internal') setActiveInternalTab('scoring');
      } else if (key === '3') {
        if (platformMode === 'internal') setActiveInternalTab('preparation');
      } else if (key === '4') {
        if (platformMode === 'internal') setActiveInternalTab('crm');
      } else if (key === '5') {
        if (platformMode === 'internal') setActiveInternalTab('partner-packets');
      } else if (key === '6') {
        if (platformMode === 'internal') setActiveInternalTab('proof-system');
      } else if (key === '7') {
        if (platformMode === 'internal') setActiveInternalTab('staff-daily-log');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [platformMode]);

  // Platform switcher with URL Hash update & Auth Gate
  const handleSwitchPlatform = (mode: TohPlatformMode) => {
    if (mode === 'internal') {
      if (!authenticatedStaff) {
        setIsStaffAuthModalOpen(true);
        return;
      }
      setPlatformMode('internal');
      window.location.hash = 'portal=admin';
    } else {
      setPlatformMode('public');
      window.location.hash = 'portal=student';
    }
  };

  // Staff Auth Handlers
  const handleStaffAuthenticated = (staff: StaffUser) => {
    setAuthenticatedStaff(staff);
    setIsStaffAuthModalOpen(false);
    setPlatformMode('internal');
    window.location.hash = 'portal=admin';
  };

  const handleStaffLogout = () => {
    setAuthenticatedStaff(null);
    setPlatformMode('public');
    window.location.hash = 'portal=student';
  };

  const handleRedeemStaffInvite = (inviteCode: string, name: string, email: string) => {
    const normalizedCode = (inviteCode || '').trim().toUpperCase();
    const invIndex = staffInvitations.findIndex(i => i.inviteCode.toUpperCase() === normalizedCode && i.status === 'Pending');
    
    if (invIndex === -1) {
      return { success: false, error: 'Invalid or expired Admin Invite Code. Please check with your Admissions Director.' };
    }

    const invitation = staffInvitations[invIndex];
    const newStaffId = `staff-${Date.now().toString().slice(-4)}`;
    const newStaff: StaffUser = {
      id: newStaffId,
      name,
      email,
      role: invitation.role,
      department: 'Candidate Preparation & Admissions',
      avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250`,
      status: 'Active',
      joinedAt: new Date().toISOString().split('T')[0],
      lastLoginAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      permissions: ['score_candidates', 'manage_crm', 'generate_packets']
    };

    setStaffMembers(prev => [...prev, newStaff]);
    setStaffInvitations(prev => prev.map((inv, idx) => idx === invIndex ? { ...inv, status: 'Accepted' } : inv));
    return { success: true, staff: newStaff };
  };

  const handleGenerateStaffInvite = (email: string, role: StaffRole) => {
    const codeSuffix = Math.floor(1000 + Math.random() * 9000);
    const roleSlug = role.split(' ')[0].toUpperCase();
    const newInvite: StaffInvitation = {
      id: `inv-${Date.now().toString().slice(-4)}`,
      email,
      role,
      inviteCode: `TOH-INV-${roleSlug}-${codeSuffix}`,
      invitedBy: authenticatedStaff?.name || 'Adepegba Oyindamola',
      invitedAt: new Date().toISOString().split('T')[0],
      expiresAt: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      status: 'Pending',
      directLink: `${window.location.origin}/#portal=admin&invite=TOH-INV-${roleSlug}-${codeSuffix}`
    };

    setStaffInvitations(prev => [newInvite, ...prev]);
    return newInvite;
  };

  const handleRevokeStaffInvite = (inviteId: string) => {
    setStaffInvitations(prev => prev.map(inv => inv.id === inviteId ? { ...inv, status: 'Revoked' } : inv));
  };

  // Handler: Open AI Assistant with prompt
  const handleOpenCopilot = (prompt?: string) => {
    if (prompt) {
      setCopilotInitialPrompt(prompt);
    }
    setIsCopilotOpen(true);
  };

  // Handler: Add new student from intake
  const handleStudentCreated = (newStudent: StudentRecord) => {
    setStudents(prev => [newStudent, ...prev]);
    setSelectedStudentId(newStudent.id);
  };

  // Handler: Bulk add students from JSON intake
  const handleBulkStudentsImported = (newStudents: StudentRecord[]) => {
    setStudents(prev => [...newStudents, ...prev]);
    if (newStudents.length > 0) {
      setSelectedStudentId(newStudents[0].id);
    }
  };

  // Handler: Delete selected students with confirmation
  const handleDeleteStudents = (studentIds: string[]) => {
    setStudents(prev => prev.filter(s => !studentIds.includes(s.id)));
    if (selectedStudentId && studentIds.includes(selectedStudentId)) {
      const remaining = students.filter(s => !studentIds.includes(s.id));
      setSelectedStudentId(remaining[0]?.id || '');
    }
  };

  // Handler: Add manual engagement timeline log
  const handleAddHistoryItem = (item: Omit<EngagementHistoryItem, 'id'>) => {
    const newItem: EngagementHistoryItem = {
      ...item,
      id: `log-${Date.now()}`
    };
    setCustomHistoryLogs(prev => [newItem, ...prev]);
  };

  // Handler: Add staff daily check-in standup log
  const handleAddStaffCheckIn = (logData: Omit<StaffCheckInLog, 'id' | 'createdAt'>) => {
    const newCheckIn: StaffCheckInLog = {
      ...logData,
      id: `chk-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setStaffCheckIns(prev => [newCheckIn, ...prev]);
  };

  // Handler: Bulk update student CRM status
  const handleBulkUpdateStudentStatus = (studentIds: string[], status: StudentStatus) => {
    const today = new Date().toISOString().split('T')[0];
    setStudents(prev =>
      prev.map(s => studentIds.includes(s.id) ? { ...s, status, updatedAt: today } : s)
    );
  };

  // Handler: Bulk update student track
  const handleBulkUpdateStudentTrack = (studentIds: string[], track: PreparationTrack) => {
    const today = new Date().toISOString().split('T')[0];
    setStudents(prev =>
      prev.map(s => studentIds.includes(s.id) ? { ...s, assignedTrack: track, updatedAt: today } : s)
    );
  };

  // Handler: Bulk assign student staff lead
  const handleBulkAssignStudentStaff = (studentIds: string[], staff: string) => {
    const today = new Date().toISOString().split('T')[0];
    setStudents(prev =>
      prev.map(s => studentIds.includes(s.id) ? { ...s, assignedStaff: staff, updatedAt: today } : s)
    );
  };

  // Handler: Book a service
  const handleBookService = (serviceName: string, studentName: string, email: string, phone: string, notes: string) => {
    const emailNorm = (email || '').trim().toLowerCase();
    const existing = emailNorm ? students.find(s => (s.email || '').toLowerCase() === emailNorm) : null;
    if (existing) {
      setStudents(prev =>
        prev.map(s => {
          if (s.id !== existing.id) return s;
          const updatedServices = (s.servicesUsed || []).includes(serviceName) 
            ? s.servicesUsed 
            : [...(s.servicesUsed || []), serviceName];
          return {
            ...s,
            servicesUsed: updatedServices,
            operationalNotes: `${s.operationalNotes || ''}\n[Service Reserved]: ${serviceName} on ${new Date().toISOString().split('T')[0]}`
          };
        })
      );
    }
  };

  // Handler: Update student scores from scoring engine
  const handleUpdateStudentScores = (studentId: string, scores: ScoreDimensions, notes?: string) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id !== studentId) return s;
        const total = 
          scores.cvQuality + 
          scores.communication + 
          scores.linkedInPresence + 
          scores.experience + 
          scores.portfolio + 
          scores.professionalism + 
          scores.responsiveness;

        let newTier: ReadinessTierCode = 'T1';
        let newTrack: PreparationTrack = 'Foundation';
        if (total >= 61) { newTier = 'T5'; newTrack = 'Advanced'; }
        else if (total >= 51) { newTier = 'T4'; newTrack = 'Intermediate'; }
        else if (total >= 36) { newTier = 'T3'; newTrack = 'Intermediate'; }
        else if (total >= 21) { newTier = 'T2'; newTrack = 'Foundation'; }

        return {
          ...s,
          scores,
          totalScore: total,
          tier: newTier,
          assignedTrack: newTrack,
          operationalNotes: notes || s.operationalNotes,
          updatedAt: new Date().toISOString().split('T')[0]
        };
      })
    );
  };

  // Handler: Update student CRM status
  const handleUpdateStudentStatus = (studentId: string, status: StudentStatus) => {
    setStudents(prev =>
      prev.map(s => s.id === studentId ? { ...s, status, updatedAt: new Date().toISOString().split('T')[0] } : s)
    );
  };

  // Handler: Update student CRM notes
  const handleUpdateStudentNotes = (studentId: string, notes: string) => {
    setStudents(prev =>
      prev.map(s => s.id === studentId ? { ...s, operationalNotes: notes, updatedAt: new Date().toISOString().split('T')[0] } : s)
    );
  };

  // Handler: Update student preparation track
  const handleUpdateStudentTrack = (studentId: string, track: PreparationTrack) => {
    setStudents(prev =>
      prev.map(s => s.id === studentId ? { ...s, assignedTrack: track, updatedAt: new Date().toISOString().split('T')[0] } : s)
    );
  };

  // Handler: Toggle preparation service delivery
  const handleToggleStudentService = (studentId: string, serviceName: string) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id !== studentId) return s;
        const exists = s.servicesUsed.includes(serviceName);
        const updatedServices = exists
          ? s.servicesUsed.filter(srv => srv !== serviceName)
          : [...s.servicesUsed, serviceName];
        return {
          ...s,
          servicesUsed: updatedServices,
          updatedAt: new Date().toISOString().split('T')[0]
        };
      })
    );
  };

  // Handler: Upgrade student score in preparation simulator
  const handleUpgradeStudentScore = (studentId: string, scoreDelta: number, newTier: ReadinessTierCode) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id !== studentId) return s;
        const newTotal = Math.min(70, s.totalScore + scoreDelta);
        return {
          ...s,
          totalScore: newTotal,
          tier: newTier,
          status: newTotal >= 51 ? 'Qualified' : 'In Preparation',
          updatedAt: new Date().toISOString().split('T')[0],
          operationalNotes: `${s.operationalNotes}\nUpgraded score to ${newTotal}/70 (${newTier}) via internal preparation.`
        };
      })
    );
  };

  // Handler: Add partner submission packet
  const handleCreatePacket = (newPacket: CandidateSubmissionPacket) => {
    setPackets(prev => [newPacket, ...prev]);
    setStudents(prev =>
      prev.map(s => s.id === newPacket.studentId ? { ...s, status: 'Submitted', updatedAt: new Date().toISOString().split('T')[0] } : s)
    );
  };

  // Handler: Add success proof
  const handleAddProof = (newProof: SuccessProofRecord) => {
    setProofs(prev => [newProof, ...prev]);
    setStudents(prev =>
      prev.map(s => s.fullName === newProof.studentName ? { ...s, status: 'Successful', updatedAt: new Date().toISOString().split('T')[0] } : s)
    );
  };

  // Handler: Add internal uploaded opportunity
  const handleAddInternalOpportunity = (newOpp: InternalOpportunityUpload) => {
    setInternalOpportunities(prev => [newOpp, ...prev]);
  };

  // Handler: Dispatch opportunity to student
  const handleDispatchOpportunityToStudent = (opportunityId: string, studentId: string) => {
    const targetOpp = internalOpportunities.find(o => o.id === opportunityId);
    const targetStudent = students.find(s => s.id === studentId);
    if (!targetOpp || !targetStudent) return;

    setStudents(prev =>
      prev.map(s => {
        if (s.id !== studentId) return s;
        const exists = s.opportunitiesApplied.includes(targetOpp.title);
        return {
          ...s,
          opportunitiesApplied: exists ? s.opportunitiesApplied : [...s.opportunitiesApplied, targetOpp.title],
          updatedAt: new Date().toISOString().split('T')[0],
          operationalNotes: `${s.operationalNotes}\nDispatched opportunity "${targetOpp.title}" via internal matching engine.`
        };
      })
    );

    const newPacket: CandidateSubmissionPacket = {
      id: `PKT-${Date.now().toString().slice(-4)}`,
      studentId: targetStudent.id,
      studentName: targetStudent.fullName,
      opportunityId: targetOpp.id,
      opportunityName: targetOpp.title,
      partnerName: targetOpp.partnerName,
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'Sent to Partner',
      profileSummary: `${targetStudent.fullName} (${targetStudent.courseDepartment}, ${targetStudent.schoolName}) - Verified Tier ${targetStudent.tier} Candidate (${targetStudent.totalScore}/70 pts).`,
      readinessTier: targetStudent.tier,
      readinessScore: targetStudent.totalScore,
      scoreBreakdownNotes: `Automated match for ${targetOpp.title}. CV ATS score verified, strong academic velocity.`,
      relevantSkills: targetStudent.keySkills,
      opportunityFitReasoning: `Candidate background in ${targetStudent.courseDepartment} perfectly matches target requirements.`,
      cvDossierUrl: targetStudent.cvUrl || 'https://storage.toh.tiri.io/cvs/verified-candidate.pdf',
      sopText: targetStudent.sopExcerpt || 'Candidate statement of purpose on file and verified.'
    };

    setPackets(prev => [newPacket, ...prev]);
  };

  // Handler: Toggle roadmap milestone deliverable
  const handleToggleMilestone = (weekNum: number, deliverableIndex: number) => {
    setRoadmap(prev =>
      prev.map(m => {
        if (m.week !== weekNum) return m;
        const updatedDelivs = m.deliverables.map((d, idx) =>
          idx === deliverableIndex ? { ...d, completed: !d.completed } : d
        );
        const completedCount = updatedDelivs.filter(d => d.completed).length;
        const progressPercentage = Math.round((completedCount / Math.max(1, updatedDelivs.length)) * 100);
        return {
          ...m,
          deliverables: updatedDelivs,
          progressPercentage,
          status: progressPercentage === 100 ? 'Completed' : progressPercentage > 0 ? 'In Progress' : 'Upcoming'
        };
      })
    );
  };

  // ==========================================
  // RENDER 1: PUBLIC STUDENT PLATFORM
  // ==========================================
  if (platformMode === 'public') {
    return (
      <div id="toh-public-platform" className="min-h-screen w-screen bg-slate-50 text-slate-900 font-sans flex flex-col overflow-x-hidden">
        {/* Public Navigation Bar */}
        <TohPublicNavbar
          activeTab={publicTab}
          setActiveTab={setPublicTab}
          onSwitchToInternal={() => handleSwitchPlatform('internal')}
          onOpenBookingModal={(svc) => {
            if (svc) setPreSelectedService(svc);
            setPublicTab('services-catalog');
          }}
        />

        {/* Public Main Container */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          
          {/* TAB 1: Explore Opportunities Board */}
          {publicTab === 'explore' && (
            <TohPublicExploreView
              partnerOpportunities={partners}
              internalOpportunities={internalOpportunities}
              onSelectOpportunityToApply={(oppTitle) => {
                setPreSelectedOpportunity(oppTitle);
                setPublicTab('apply-intake');
              }}
              onNavigateToDiagnostic={() => setPublicTab('diagnostic-test')}
              onNavigateToIntake={() => setPublicTab('apply-intake')}
              onNavigateToServices={() => setPublicTab('services-catalog')}
            />
          )}

          {/* TAB 2: 70-Point Readiness Diagnostic (Student Self-Test) */}
          {publicTab === 'diagnostic-test' && (
            <TohPublicDiagnosticView
              onApplyWithScore={(scores, total, tier) => {
                setPublicTab('apply-intake');
              }}
              onNavigateToServices={() => setPublicTab('services-catalog')}
            />
          )}

          {/* TAB 3: Student Intake & Application Gateway */}
          {publicTab === 'apply-intake' && (
            <div className="space-y-6 pb-16">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Student Intake & Candidate Gateway</h2>
                  <p className="text-xs text-slate-500">
                    Complete your onboarding profile below to enter the verified 2026 TIRI Candidate Pool.
                  </p>
                </div>
                <button
                  onClick={() => setPublicTab('diagnostic-test')}
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Need to check score first?
                </button>
              </div>

              <TohIntakeFormView
                onStudentCreated={(st) => {
                  handleStudentCreated(st);
                  setPublicTab('track-status');
                }}
                onNavigateToScoring={() => setPublicTab('track-status')}
                onNavigateToCrm={() => setPublicTab('track-status')}
                onOpenCopilot={handleOpenCopilot}
              />
            </div>
          )}

          {/* TAB 4: CV & Career Preparation Services (₦12,000) */}
          {publicTab === 'services-catalog' && (
            <TohPublicServicesView
              catalog={monetizationCatalog}
              onBookService={handleBookService}
              preSelectedService={preSelectedService}
            />
          )}

          {/* TAB 5: Track Application Status */}
          {publicTab === 'track-status' && (
            <TohPublicApplicationTrackerView
              students={students}
              onNavigateToDiagnostic={() => setPublicTab('diagnostic-test')}
              onNavigateToServices={() => setPublicTab('services-catalog')}
            />
          )}

          {/* TAB 6: Success Proof & Hall of Fame */}
          {publicTab === 'success-proof' && (
            <TohPublicProofView
              proofs={proofs}
              onNavigateToDiagnostic={() => setPublicTab('diagnostic-test')}
              onNavigateToIntake={() => setPublicTab('apply-intake')}
            />
          )}
        </main>

        {/* Public Footer */}
        <footer className="bg-[#0A0F1D] text-slate-400 border-t border-slate-800 py-12 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-sky-500 flex items-center justify-center text-white font-black text-xs">
                  T
                </div>
                <span className="font-extrabold text-white text-base tracking-tight">TIRI Opportunity Hub</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Empowering African students and young professionals with structured preparation and direct access to global academic scholarships, corporate fellowships, and remote placements.
              </p>
              <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified 70-Point Readiness Standard</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Student Portals</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => setPublicTab('explore')} className="hover:text-white transition-colors">
                    Explore Scholarships & Internships
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicTab('diagnostic-test')} className="hover:text-white transition-colors">
                    Free 70-Point Readiness Test
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicTab('services-catalog')} className="hover:text-white transition-colors">
                    ₦12,000 CV Optimization Package
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicTab('track-status')} className="hover:text-white transition-colors">
                    Track My Submission Status
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicTab('success-proof')} className="hover:text-white transition-colors">
                    Recipient Hall of Fame
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Key Service Rates</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex justify-between">
                  <span>CV ATS Optimization:</span>
                  <strong className="text-white font-mono">₦12,000</strong>
                </li>
                <li className="flex justify-between">
                  <span>SOP Master Narrative:</span>
                  <strong className="text-white font-mono">₦25,000</strong>
                </li>
                <li className="flex justify-between">
                  <span>Mock Interview Prep:</span>
                  <strong className="text-white font-mono">₦20,000</strong>
                </li>
                <li className="flex justify-between">
                  <span>Full Application Bundle:</span>
                  <strong className="text-emerald-400 font-mono">₦55,000</strong>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Staff & Admin Access</h4>
              <p className="text-xs text-slate-400">
                Authorized admissions officers, coaches, and university partners can access the internal operations workspace below.
              </p>
              <button
                id="btn-footer-switch-to-internal"
                onClick={() => handleSwitchPlatform('internal')}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-amber-500/30 transition-all flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Launch Staff Ops Workspace</span>
              </button>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <p>© 2026 TIRI (The International Readiness Initiative). All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
              <span>•</span>
              <span>Displacement Portal SDK</span>
            </div>
          </div>
        </footer>

        {/* Staff Authentication Gate Modal */}
        <StaffAuthModal
          isOpen={isStaffAuthModalOpen}
          onClose={() => setIsStaffAuthModalOpen(false)}
          staffMembers={staffMembers}
          invitations={staffInvitations}
          onStaffAuthenticated={handleStaffAuthenticated}
          onRedeemInvite={handleRedeemStaffInvite}
        />
      </div>
    );
  }

  // ==========================================
  // RENDER 2: INTERNAL OPS & CRM WORKSPACE
  // ==========================================
  return (
    <div id="toh-app-root" className="flex h-screen w-screen bg-slate-100 text-slate-900 overflow-hidden select-none font-sans">
      
      {/* 1. TOH Operational Sidebar Navigation */}
      <TohSidebar
        activeTab={activeInternalTab}
        setActiveTab={setActiveInternalTab}
        students={students}
        currentStaff={authenticatedStaff}
        onOpenStaffInviteModal={() => setIsStaffInviteManagerOpen(true)}
        onLogoutStaff={handleStaffLogout}
        onOpenCopilot={handleOpenCopilot}
        onSwitchToPublic={() => handleSwitchPlatform('public')}
      />

      {/* 2. Main Content Viewport */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        
        {/* Global TOH Navbar */}
        <TohNavbar
          activeTab={activeInternalTab}
          setActiveTab={setActiveInternalTab}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenCopilot={handleOpenCopilot}
          onSwitchToPublic={() => handleSwitchPlatform('public')}
          onOpenCheckIn={() => setIsCheckInOpen(true)}
          onOpenShortcutsHelp={() => setIsShortcutsHelpOpen(true)}
        />

        {/* Dynamic Operational System Views */}
        <main className="flex-1 flex overflow-hidden relative bg-slate-50">
          
          {/* SYS 00: Architecture Overview */}
          {activeInternalTab === 'overview' && (
            <TohOverviewView
              students={students}
              partners={partners}
              packets={packets}
              proofs={proofs}
              roadmap={roadmap}
              setActiveTab={setActiveInternalTab}
              onOpenCopilot={handleOpenCopilot}
            />
          )}

          {/* Staff Daily Standup & Productivity Log */}
          {activeInternalTab === 'staff-daily-log' && (
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              <StaffDailyLogView
                currentStaff={authenticatedStaff}
                checkInLogs={staffCheckIns}
                onAddCheckIn={handleAddStaffCheckIn}
                onOpenCopilot={handleOpenCopilot}
              />
            </div>
          )}

          {/* SYS 01: Intake Form */}
          {activeInternalTab === 'intake' && (
            <TohIntakeFormView
              onStudentCreated={handleStudentCreated}
              onBulkStudentsCreated={handleBulkStudentsImported}
              onNavigateToScoring={(sId) => {
                setSelectedStudentId(sId);
                setActiveInternalTab('scoring');
              }}
              onNavigateToCrm={(sId) => {
                if (sId) setSelectedStudentId(sId);
                setActiveInternalTab('crm');
              }}
              onNavigateToAnalytics={() => setActiveInternalTab('analytics')}
              onOpenCopilot={handleOpenCopilot}
            />
          )}

          {/* SYS 02: Readiness Scoring */}
          {activeInternalTab === 'scoring' && (
            <ReadinessScoringView
              students={students}
              selectedStudentId={selectedStudentId}
              onSelectStudent={(id) => setSelectedStudentId(id)}
              onUpdateStudentScores={handleUpdateStudentScores}
              onRouteToPreparation={(sId, track) => {
                setSelectedStudentId(sId);
                handleUpdateStudentTrack(sId, track);
                setActiveInternalTab('preparation');
              }}
              onOpenCopilot={handleOpenCopilot}
            />
          )}

          {/* SYS 03: Preparation Workflow */}
          {activeInternalTab === 'preparation' && (
            <PreparationWorkflowView
              students={students}
              onUpdateStudentTrack={handleUpdateStudentTrack}
              onToggleStudentService={handleToggleStudentService}
              onUpgradeStudentScore={handleUpgradeStudentScore}
              onOpenCopilot={handleOpenCopilot}
            />
          )}

          {/* SYS 04: Student CRM with Bulk Actions & History Timeline */}
          {activeInternalTab === 'crm' && (
            <StudentCrmView
              students={students}
              onUpdateStatus={handleUpdateStudentStatus}
              onUpdateNotes={handleUpdateStudentNotes}
              onBulkUpdateStatus={handleBulkUpdateStudentStatus}
              onBulkUpdateTrack={handleBulkUpdateStudentTrack}
              onBulkAssignStaff={handleBulkAssignStudentStaff}
              onDeleteStudents={handleDeleteStudents}
              customHistoryLogs={customHistoryLogs}
              onAddHistoryItem={handleAddHistoryItem}
              onNavigateToScoring={(sId) => {
                setSelectedStudentId(sId);
                setActiveInternalTab('scoring');
              }}
              onNavigateToPreparation={(sId) => {
                setSelectedStudentId(sId);
                setActiveInternalTab('preparation');
              }}
              onNavigateToPartnerPacket={(sId) => {
                setSelectedStudentId(sId);
                setActiveInternalTab('partner-packets');
              }}
              onOpenCopilot={handleOpenCopilot}
              onOpenIntake={() => setActiveInternalTab('intake')}
            />
          )}

          {/* Performance Analytics & Service Utilization */}
          {activeInternalTab === 'analytics' && (
            <PerformanceAnalyticsView
              students={students}
              partners={partners}
              packets={packets}
              proofs={proofs}
              monetizationCatalog={monetizationCatalog}
              onOpenCopilot={handleOpenCopilot}
              onNavigateToCrm={() => setActiveInternalTab('crm')}
              onNavigateToScoring={() => setActiveInternalTab('scoring')}
            />
          )}

          {/* Opportunities Hub & Candidate Matching */}
          {activeInternalTab === 'opportunities-workspace' && (
            <InternalOpportunitiesWorkspaceView
              students={students}
              opportunities={internalOpportunities}
              onAddOpportunity={handleAddInternalOpportunity}
              onDispatchToStudent={handleDispatchOpportunityToStudent}
              onNavigateToPartnerPacket={(sId) => {
                setSelectedStudentId(sId);
                setActiveInternalTab('partner-packets');
              }}
              onOpenCopilot={handleOpenCopilot}
            />
          )}

          {/* SYS 05: Partner Packets */}
          {activeInternalTab === 'partner-packets' && (
            <PartnerSubmissionView
              students={students}
              partners={partners}
              packets={packets}
              onCreatePacket={handleCreatePacket}
              onUpdatePacketStatus={() => {}}
              onOpenCopilot={handleOpenCopilot}
            />
          )}

          {/* SYS 06: Proof System & Roadmap */}
          {(activeInternalTab === 'proof-system' || activeInternalTab === 'build-roadmap') && (
            <SuccessProofEngineView
              proofs={proofs}
              roadmap={roadmap}
              onAddProof={handleAddProof}
              onToggleMilestone={handleToggleMilestone}
              onOpenCopilot={handleOpenCopilot}
            />
          )}

          {/* Backend Database & Portal Displacement Center */}
          {activeInternalTab === 'database-portal' && (
            <BackendDatabasePortalView
              students={students}
              partners={partners}
              opportunities={internalOpportunities}
              packets={packets}
              proofs={proofs}
              monetizationCatalog={monetizationCatalog}
              onOpenCopilot={handleOpenCopilot}
            />
          )}
        </main>
      </div>

      {/* Floating "Any help? / Strategic AI Assistant" widget */}
      {!isCopilotOpen && (
        <button
          id="btn-floating-help"
          onClick={() => handleOpenCopilot('How can I optimize student advancement operations in TOH today?')}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-xl shadow-slate-900/30 border border-slate-700 transition-all hover:scale-105 active:scale-95 group"
        >
          <div className="relative">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </div>
          <div className="text-left">
            <span className="text-xs font-bold block text-white">Staff AI Ops</span>
            <span className="text-[10px] text-sky-300 block -mt-0.5">TOH Co-Pilot</span>
          </div>
        </button>
      )}

      {/* Strategic AI Co-Pilot Drawer */}
      <TohCopilotDrawer
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        initialPrompt={copilotInitialPrompt}
        activeContext={{
          activeView: activeInternalTab,
          studentCount: students.length,
          students,
        }}
      />

      {/* Global Command Palette Search (⌘K) */}
      <TohSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        students={students}
        partners={partners}
        proofs={proofs}
        onNavigateToTab={setActiveInternalTab}
        onSelectStudent={(sId) => setSelectedStudentId(sId)}
      />

      {/* Staff Authentication Gate Modal */}
      <StaffAuthModal
        isOpen={isStaffAuthModalOpen}
        onClose={() => {
          setIsStaffAuthModalOpen(false);
          if (!authenticatedStaff) {
            setPlatformMode('public');
            window.location.hash = 'portal=student';
          }
        }}
        staffMembers={staffMembers}
        invitations={staffInvitations}
        onStaffAuthenticated={handleStaffAuthenticated}
        onRedeemInvite={handleRedeemStaffInvite}
      />

      {/* Staff Invitation & Role Management Modal (Admin) */}
      {authenticatedStaff && (
        <StaffInviteManagerModal
          isOpen={isStaffInviteManagerOpen}
          onClose={() => setIsStaffInviteManagerOpen(false)}
          currentStaff={authenticatedStaff}
          staffMembers={staffMembers}
          invitations={staffInvitations}
          onGenerateInvite={handleGenerateStaffInvite}
          onRevokeInvite={handleRevokeStaffInvite}
        />
      )}

      {/* Staff Daily Standup / Productivity Check-In Modal */}
      <StaffDailyCheckInModal
        isOpen={isCheckInOpen}
        onClose={() => setIsCheckInOpen(false)}
        currentStaff={authenticatedStaff}
        checkInLogs={staffCheckIns}
        onSubmitCheckIn={handleAddStaffCheckIn}
      />

      {/* Internal Keyboard Shortcuts Help Modal (HotKey: H) */}
      <KeyboardShortcutsHelpModal
        isOpen={isShortcutsHelpOpen}
        onClose={() => setIsShortcutsHelpOpen(false)}
      />

    </div>
  );
}
