import { StaffUser, StaffInvitation } from '../types/toh';

export const INITIAL_STAFF_MEMBERS: StaffUser[] = [
  {
    id: 'staff-001',
    name: 'Adepegba Oyindamola',
    email: 'executive.director@tiri.io',
    role: 'Director',
    department: 'Executive Office & Strategic Partnerships',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    status: 'Active',
    joinedAt: '2025-01-10',
    lastLoginAt: '2026-08-17 17:30',
    permissions: ['all', 'admin', 'invite_staff', 'export_data', 'delete_records']
  },
  {
    id: 'staff-002',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@tiri.io',
    role: 'Transformation Lead',
    department: 'Candidate Preparation & Diagnostic Review',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    status: 'Active',
    joinedAt: '2025-03-15',
    lastLoginAt: '2026-08-17 16:45',
    permissions: ['score_candidates', 'assign_tracks', 'manage_crm', 'generate_packets']
  },
  {
    id: 'staff-003',
    name: 'Chuka Obi',
    email: 'admissions@tiri.io',
    role: 'Admissions Coach',
    department: 'Student Intake & Interview Simulation',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    status: 'Active',
    joinedAt: '2025-06-01',
    lastLoginAt: '2026-08-17 14:20',
    permissions: ['score_candidates', 'manage_crm', 'conduct_interviews']
  },
  {
    id: 'staff-004',
    name: 'Amara Nwosu',
    email: 'ops@tiri.io',
    role: 'Operations Admin',
    department: 'Partner Packet Routing & Database',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    status: 'Active',
    joinedAt: '2025-08-20',
    lastLoginAt: '2026-08-17 15:10',
    permissions: ['manage_crm', 'database_export', 'partner_routing']
  }
];

export const INITIAL_STAFF_INVITATIONS: StaffInvitation[] = [
  {
    id: 'inv-001',
    email: 'new.fellow@tiri.io',
    role: 'Transformation Lead',
    inviteCode: 'TOH-INV-LEAD-8841',
    invitedBy: 'Adepegba Oyindamola',
    invitedAt: '2026-08-14',
    expiresAt: '2026-08-30',
    status: 'Pending',
    directLink: `${window.location.origin}#portal=admin&invite=TOH-INV-LEAD-8841`
  },
  {
    id: 'inv-002',
    email: 'coach.lagos@tiri.io',
    role: 'Admissions Coach',
    inviteCode: 'TOH-INV-COACH-4412',
    invitedBy: 'Adepegba Oyindamola',
    invitedAt: '2026-08-15',
    expiresAt: '2026-08-31',
    status: 'Pending',
    directLink: `${window.location.origin}#portal=admin&invite=TOH-INV-COACH-4412`
  },
  {
    id: 'inv-003',
    email: 'operations.fellow@tiri.io',
    role: 'Operations Admin',
    inviteCode: 'TOH-INV-ADMIN-2026',
    invitedBy: 'Adepegba Oyindamola',
    invitedAt: '2026-08-16',
    expiresAt: '2026-09-01',
    status: 'Pending',
    directLink: `${window.location.origin}#portal=admin&invite=TOH-INV-ADMIN-2026`
  }
];
