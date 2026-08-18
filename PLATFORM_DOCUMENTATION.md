# TIRI OPPORTUNITY HUB (TOH) — FULL PLATFORM ARCHITECTURE & SEPARATION BLUEPRINT

**Platform Reference Version:** 2026.3-Enterprise  
**Primary Mission:** Connecting high-potential African students, graduates, and professionals with global scholarships, fellowships, internships, and corporate placements through a standardized 70-point readiness diagnostic, rigorous preparation tracks, and zero-chaos partner dispatch packets.

---

## 1. EXECUTIVE SUMMARY & PLATFORM DIVISION

The codebase is split into **two strictly distinct platforms** that can operate as independent applications or unified modular micro-frontends:

```
                          ┌─────────────────────────────────────────────────────────┐
                          │               TIRI OPPORTUNITY HUB (TOH)                │
                          └───────────────────────────┬─────────────────────────────┘
                                                      │
                       ┌──────────────────────────────┴──────────────────────────────┐
                       │                                                             │
        ┌──────────────▼──────────────┐                               ┌──────────────▼──────────────┐
        │   STUDENT-FACING PORTAL     │                               │     STAFF / OPS WORKSPACE   │
        │  URL Route: #portal=student │                               │  URL Route: #portal=admin   │
        └──────────────┬──────────────┘                               └──────────────┬──────────────┘
                       │                                                             │
        ┌──────────────┴──────────────┐                               ┌──────────────┴──────────────┐
        │ • Opportunity Explorer      │                               │ • Admin Access Control      │
        │ • 70-Pt Self-Diagnostic     │                               │ • 8-Stage Student CRM       │
        │ • Intake Application Form   │                               │ • 70-Pt Scoring Matrix      │
        │ • Service Booking (₦12,000) │                               │ • Preparation Tracks        │
        │ • Submission Status Tracker │                               │ • Bulk JSON & CSV Importers │
        │ • Proof & Hall of Fame      │                               │ • Partner Packet Generator  │
        │ • PDF Dossier Downloads     │                               │ • Visual Performance Charts │
        └─────────────────────────────┘                               │ • Chronological Timeline    │
                                                                      │ • Automated Risk Alerts     │
                                                                      └─────────────────────────────┘
```

---

## 2. SEPARATION & WORKSPACE ISOLATION STRATEGY

If you are migrating or spinning off each platform into a separate workspace/repo, follow this division matrix:

### A. Repository 1: `toh-student-portal` (Public Facing)
* **Target Audience:** Undergraduate students, graduate scholarship seekers, job applicants, partner universities.
* **Core Components:**
  * `TohPublicNavbar.tsx`: Public navigation and entry point.
  * `TohPublicExploreView.tsx`: Filterable opportunity directory (Fully-funded scholarships, remote internships, global fellowships).
  * `TohPublicDiagnosticView.tsx`: Student-facing interactive 70-point diagnostic test with instant Tier calculation ($T_1 - T_5$).
  * `TohPublicServicesView.tsx`: Monetization and service booking (CV ATS Optimization at ₦12,000, SOP Master Narrative at ₦25,000, Mock Interviews at ₦20,000).
  * `TohPublicApplicationTrackerView.tsx`: Live submission tracking by Student ID/Email.
  * `TohPublicProofView.tsx`: Verified scholarship wins and placement testimonials.
  * `pdfGenerator.ts`: Client-side official intake dossier and diagnostic report generation via `jspdf` and `jspdf-autotable`.

### B. Repository 2: `toh-ops-workspace` (Internal Staff Platform)
* **Target Audience:** Admissions Coaches, Transformation Leads, Operations Admins, Executive Directors.
* **Security & Auth:**
  * `StaffAuthModal.tsx`: Staff credential authentication gate.
  * `StaffInviteManagerModal.tsx`: Role-based invite generator (`Director`, `Transformation Lead`, `Admissions Coach`, `Operations Admin`) with single-use invite codes (`TOH-INV-*`).
* **Core Systems:**
  * `TohSidebar.tsx`: Navigation sidebar with live readiness tier counters ($T_1 - T_5$) and staff lock controls.
  * `TohNavbar.tsx`: Staff header with command palette (`⌘K`), quick-links, and search.
  * `TohOverviewView.tsx` (SYS 00): Executive metrics, pipeline velocity, stage distribution, and revenue summary.
  * `TohIntakeFormView.tsx` (SYS 01): Unified manual candidate onboarding and Bulk JSON importer.
  * `JsonStudentImporter.tsx`: Live JSON syntax parser, validation engine, and batch database committer.
  * `ReadinessScoringView.tsx` (SYS 02): 7-dimension scoring sliders (CV, Communication, LinkedIn, Experience, Portfolio, Professionalism, Responsiveness).
  * `PreparationWorkflowView.tsx` (SYS 03): Foundation, Intermediate, and Advanced track curriculum tracking.
  * `StudentCrmView.tsx` (SYS 04): 8-stage lifecycle board, batch operations, safety delete confirmation, and risk triggers.
  * `EngagementTimelineView.tsx`: Chronological ledger of all candidate events and staff logs.
  * `InternalOpportunitiesWorkspaceView.tsx`: Internal corporate/scholarship pipeline and candidate matching.
  * `PartnerSubmissionView.tsx` (SYS 05): Zero-chaos partner submission packet generator.
  * `PerformanceAnalyticsView.tsx`: Visual analytics dashboard with Recharts (competency radar, tier breakdown, service utilization).
  * `BackendDatabasePortalView.tsx`: Database inspector, CSV exporter, API endpoints, and embed code generator.
  * `SuccessProofEngineView.tsx` (SYS 06): Proof vault and 4-week infrastructure roadmap builder.
  * `TohCopilotDrawer.tsx`: Embedded AI operations assistant.

---

## 3. CORE TECHNICAL ARCHITECTURE & DATA MODELS

### 3.1. The 70-Point Diagnostic Readiness Framework
Candidates are evaluated across 7 core dimensions (0–10 points each):

$$\text{Total Readiness Score} = \sum_{i=1}^7 S_i \quad (\text{Max } 70 \text{ Points})$$

| Dimension | Points | Description |
| :--- | :---: | :--- |
| **CV Quality & ATS Alignment** | 0 – 10 | Formatting, quantifiable impact metrics, ATS keyword match. |
| **Communication & Articulation** | 0 – 10 | Verbal precision, written SOP clarity, English proficiency. |
| **LinkedIn & Digital Footprint** | 0 – 10 | Headline optimization, thought leadership, portfolio links. |
| **Internship & Project Experience**| 0 – 10 | Practical domain work, research papers, real-world execution. |
| **Portfolio & Proof of Work** | 0 – 10 | GitHub repos, live case studies, writing samples, design decks. |
| **Professional Demeanor** | 0 – 10 | Executive presence, etiquette, partner-readiness. |
| **Punctuality & Responsiveness** | 0 – 10 | Speed of response (< 4 hours), meeting punctuality. |

#### Readiness Tiers ($T_1 - T_5$)
* **Tier 1 (0 – 20 pts):** *Unprepared / High Risk* $\rightarrow$ Assigned to **Foundation Track**.
* **Tier 2 (21 – 35 pts):** *Developing Candidate* $\rightarrow$ Assigned to **Foundation Track** + ₦12,000 CV overhaul.
* **Tier 3 (36 – 50 pts):** *Application-Ready* $\rightarrow$ Assigned to **Intermediate Track**.
* **Tier 4 (51 – 60 pts):** *Competitive Fellow* $\rightarrow$ Assigned to **Intermediate / Advanced Track**.
* **Tier 5 (61 – 70 pts):** *Elite Global Candidate* $\rightarrow$ Priority fast-track to **Partner Packets**.

---

### 3.2. 8-Stage Candidate Lifecycle Pipeline
Every candidate record transitions sequentially through 8 statuses:
1. **`New Lead`**: Newly registered candidate from the public intake or bulk JSON import.
2. **`Under Review`**: Diagnostic evaluation in progress by an Admissions Coach.
3. **`Needs Preparation`**: Candidate identified with critical deficits (Score < 35).
4. **`In Preparation`**: Enrolled in Foundation, Intermediate, or Advanced training tracks.
5. **`Qualified`**: Readiness score verified $\ge 51$ points (Tier 4 or Tier 5).
6. **`Submitted`**: Candidate packet dispatched to university committee or hiring partner.
7. **`Successful`**: Placement or scholarship secured; admitted into Hall of Fame.
8. **`Alumni`**: Ongoing mentorship and compounding proof network.

---

### 3.3. Key TypeScript Interfaces (`src/types/toh.ts`)

```typescript
export interface StudentRecord {
  id: string; // e.g. "TOH-2026-001"
  fullName: string;
  gender: string;
  ageRange: string;
  email: string;
  phoneNumber: string;
  whatsappNumber: string;
  state: string;
  country: string;
  schoolName: string;
  courseDepartment: string;
  currentLevel: string; // "300 Level", "Graduate", etc.
  graduationYear: string;
  cgpaRange?: string;
  scores: ScoreDimensions;
  totalScore: number; // 0 - 70
  tier: ReadinessTierCode; // T1 | T2 | T3 | T4 | T5
  status: StudentStatus;
  assignedTrack: PreparationTrack; // Foundation | Intermediate | Advanced
  assignedStaff: string;
  opportunityInterests: string[];
  careerInterests: string[];
  weeklyCommitmentHours: number;
  canPayPreparation: boolean;
  interestedInFastTrack: boolean;
  hasCv: boolean;
  cvUrl?: string;
  sopExcerpt?: string;
  keySkills: string[];
  servicesUsed: string[];
  activeServices?: StudentActiveService[];
  opportunitiesApplied: string[];
  operationalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: 'Director' | 'Transformation Lead' | 'Admissions Coach' | 'Operations Admin';
  department: string;
  status: 'Active' | 'Pending Invite';
  joinedAt: string;
  lastLoginAt?: string;
  permissions: string[];
}

export interface StaffInvitation {
  id: string;
  email: string;
  role: StaffRole;
  inviteCode: string; // e.g. "TOH-INV-LEAD-8841"
  invitedBy: string;
  invitedAt: string;
  expiresAt: string;
  status: 'Pending' | 'Accepted' | 'Revoked';
  directLink: string;
}

export interface EngagementHistoryItem {
  id: string;
  studentId: string;
  timestamp: string;
  type: 'status_change' | 'diagnostic_evaluated' | 'track_assigned' | 'service_booked' | 'service_completed' | 'packet_sent' | 'staff_note' | 'alert_triggered';
  title: string;
  description: string;
  actor: string;
  badge?: string;
  metadata?: Record<string, any>;
}

export interface StudentAlertRecord {
  id: string;
  studentId: string;
  studentName: string;
  alertType: 'low_readiness_score' | 'packet_delayed' | 'stalled_preparation' | 'urgent_action';
  title: string;
  message: string;
  severity: 'critical' | 'warning' | 'info';
  triggeredAt: string;
  thresholdValue?: string | number;
  actionRecommended: string;
}
```

---

## 4. KEY CAPABILITIES IMPLEMENTED & FILE DIRECTORY

```
/src
  ├── App.tsx                          # Primary Platform Router, Auth State & Hash Sync
  ├── /components
  │   ├── /auth
  │   │   ├── StaffAuthModal.tsx       # Staff Login & Invite Code Verification Modal
  │   │   └── StaffInviteManagerModal.tsx # Admin Role Invitation Generator & Revocation
  │   ├── /public
  │   │   ├── TohPublicNavbar.tsx      # Public Navigation with Portal Switching
  │   │   ├── TohPublicExploreView.tsx # Opportunity Search & Filtering Board
  │   │   ├── TohPublicDiagnosticView.tsx # Public 70-Point Readiness Assessment
  │   │   ├── TohPublicServicesView.tsx # ₦12k-₦55k Career Services Catalog & Booking
  │   │   ├── TohPublicApplicationTrackerView.tsx # Live Application Tracker
  │   │   └── TohPublicProofView.tsx   # Verified Placement Records & Testimonials
  │   ├── /crm
  │   │   ├── StudentCrmView.tsx       # 8-Stage CRM, Bulk Actions, Alerts, Delete Modal
  │   │   └── EngagementTimelineView.tsx # Chronological Visual Interaction Stream
  │   ├── /intake
  │   │   ├── TohIntakeFormView.tsx    # Candidate Intake System (Manual + Bulk Tab)
  │   │   └── JsonStudentImporter.tsx  # JSON Schema Validator, Sample Loader & Importer
  │   ├── /scoring
  │   │   └── ReadinessScoringView.tsx # 7-Dimension Interactive Assessment Matrix
  │   ├── /preparation
  │   │   └── PreparationWorkflowView.tsx # Foundation/Intermediate/Advanced Tracks
  │   ├── /opportunities
  │   │   └── InternalOpportunitiesWorkspaceView.tsx # Internal Opps & Student Matching
  │   ├── /partners
  │   │   └── PartnerSubmissionView.tsx # Structured Partner Dossier Generator
  │   ├── /analytics
  │   │   └── PerformanceAnalyticsView.tsx # Radar & Bar Charts for Tiers & Services
  │   ├── /database
  │   │   └── BackendDatabasePortalView.tsx # Live Database Explorer & CSV Generator
  │   ├── /proof
  │   │   └── SuccessProofEngineView.tsx # Proof Ledger & 4-Week Roadmap Checklist
  │   ├── /copilot
  │   │   └── TohCopilotDrawer.tsx     # Staff AI Assistant Drawer
  │   ├── /layout
  │   │   ├── TohSidebar.tsx           # Ops Workspace Sidebar with Tier Breakdown
  │   │   └── TohNavbar.tsx            # Ops Top Bar with ⌘K Search Trigger
  │   └── /common
  │       └── TohSearchModal.tsx       # Global Fuzzy Search Dialog
  ├── /data
  │   ├── tohData.ts                   # Seed Data (Students, Partners, Packets, Proofs)
  │   └── staffData.ts                 # Initial Staff Members & Active Invitations
  ├── /types
  │   └── toh.ts                       # Master TypeScript Types & Enumerations
  └── /utils
      ├── pdfGenerator.ts              # jsPDF Intake & Diagnostic Dossier Generator
      └── engagementHistory.ts         # Chronological Timeline Builder & Risk Alert Evaluator
```

---

## 5. RECENT HIGH-IMPACT FEATURES IMPLEMENTED

1. **Strict Platform Separation & URL Hash Routing**:
   - `#portal=student` loads the public candidate experience.
   - `#portal=admin` gates the internal operations workspace behind staff credentials and admin invitations.
2. **Staff Invitation & Access Control**:
   - Executive Directors can invite new team members with specific roles and 14-day expiry codes.
   - Unauthorized access redirects safely to the Student Portal.
3. **Bulk JSON Student Intake**:
   - Full JSON validation engine with schema helper and 1-click sample loader (UNN, UNILAG, ABU candidates).
   - Automated 70-point calculation and track assignment upon batch commit.
4. **CRM Bulk Selection & Deletion Safety Modal**:
   - Multi-select checkboxes with floating bulk action bar.
   - Bulk status updates, bulk track changes, bulk staff assignments, and selected CSV export.
   - **Delete Selected** trigger with an impact-summary confirmation modal displaying exact candidate names and IDs before permanent deletion.
5. **Visual Engagement History Timeline**:
   - Chronological ledger tracking candidate intake, diagnostic re-evaluations, preparation track changes, service completions, partner dispatches, and staff advisory notes.
   - Manual event logging interface for coaches and transformation leads.
6. **Automated Risk Alerts & Trigger Pipeline**:
   - Flags students whose diagnostic score is $< 35$ points (Low Score Alert).
   - Flags candidate packets remaining in review for $> 5$ days (Packet Delayed Alert).
   - Live header badge counts and 1-click filter chips to isolate high-risk candidates.
7. **Official Intake Report (PDF Generator)**:
   - One-click client-side vector PDF generation using `jspdf` and `jspdf-autotable`.
   - Generates an official candidate dossier with institutional branding, 70-point competency matrix, academic profile, payment classification, and verification watermark.

---

## 6. INSTRUCTIONS FOR SETTING UP IN A NEW WORKSPACE

If you copy this codebase into a new workspace or split it into two repositories:

1. **Install required dependencies:**
   ```bash
   npm install lucide-react jspdf jspdf-autotable recharts clsx tailwind-merge
   ```
2. **Ensure Tailwind CSS is installed** in `src/index.css` (`@import "tailwindcss";`).
3. **For Student Portal Only:** Set `const [platformMode] = useState<'public'>('public');` and remove internal staff routes.
4. **For Ops Workspace Only:** Set `const [platformMode] = useState<'internal'>('internal');` and mount `TohSidebar` + `TohNavbar` directly at root.

---
*Generated by TIRI Opportunity Hub Engineering & Architecture Core — 2026*
