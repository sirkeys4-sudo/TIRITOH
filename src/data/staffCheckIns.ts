export interface StaffCheckInLog {
  id: string;
  staffId: string;
  staffName: string;
  staffRole: string;
  date: string;
  tasks: [string, string, string]; // Top 3 tasks
  roadblocks: string;
  energyLevel: 'High' | 'Steady' | 'Blocked';
  candidatesAssistedCount: number;
  createdAt: string;
}

export const INITIAL_STAFF_CHECKINS: StaffCheckInLog[] = [
  {
    id: 'chk-001',
    staffId: 'staff-001',
    staffName: 'Adepegba Oyindamola',
    staffRole: 'Executive Director',
    date: '2026-08-17',
    tasks: [
      'Finalize Oxford Rhodes partner packet review for 5 Tier 5 candidates',
      'Sign university advancement MOU with UNILAG Engineering faculty',
      'Review Weekly Intake Diagnostic velocity with Admissions team'
    ],
    roadblocks: 'Awaiting updated CV dossiers from 3 Tier 3 candidates in Foundation track.',
    energyLevel: 'High',
    candidatesAssistedCount: 14,
    createdAt: '2026-08-17 08:30'
  },
  {
    id: 'chk-002',
    staffId: 'staff-002',
    staffName: 'Amina Bello',
    staffRole: 'Transformation Lead',
    date: '2026-08-17',
    tasks: [
      'Conduct 1-on-1 CV ATS overhaul sessions for ₦12,000 package students',
      'Audit 70-point readiness scores for incoming UNN engineering leads',
      'Publish Intermediate Track Week 2 SOP workshop materials'
    ],
    roadblocks: 'None. All coaching slots booked smoothly.',
    energyLevel: 'High',
    candidatesAssistedCount: 18,
    createdAt: '2026-08-17 09:15'
  }
];
