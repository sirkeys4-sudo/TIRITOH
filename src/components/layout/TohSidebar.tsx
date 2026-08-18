import React from 'react';
import { 
  TohNavigationTab, 
  StudentRecord, 
  READINESS_TIERS, 
  ReadinessTierCode,
  StaffUser 
} from '../../types/toh';
import { 
  ClipboardList, 
  ClipboardCheck,
  Award, 
  Repeat, 
  Users, 
  Send, 
  CheckCircle2, 
  Layers, 
  CalendarClock,
  Sparkles,
  ShieldCheck,
  Zap,
  Briefcase,
  Database,
  Globe2,
  Lock,
  ChevronRight,
  TrendingUp,
  UserPlus,
  LogOut
} from 'lucide-react';

interface TohSidebarProps {
  activeTab: TohNavigationTab;
  setActiveTab: (tab: TohNavigationTab) => void;
  students: StudentRecord[];
  currentStaff?: StaffUser | null;
  onOpenStaffInviteModal?: () => void;
  onLogoutStaff?: () => void;
  onOpenCopilot: (prompt?: string) => void;
  onSwitchToPublic: () => void;
}

export const TohSidebar: React.FC<TohSidebarProps> = ({
  activeTab,
  setActiveTab,
  students,
  currentStaff,
  onOpenStaffInviteModal,
  onLogoutStaff,
  onOpenCopilot,
  onSwitchToPublic,
}) => {
  // Compute real-time readiness breakdown
  const tierCounts: Record<ReadinessTierCode, number> = {
    T1: students.filter(s => s.tier === 'T1').length,
    T2: students.filter(s => s.tier === 'T2').length,
    T3: students.filter(s => s.tier === 'T3').length,
    T4: students.filter(s => s.tier === 'T4').length,
    T5: students.filter(s => s.tier === 'T5').length,
  };

  const navGroups = [
    {
      groupTitle: 'Pipeline & Admissions',
      items: [
        {
          id: 'overview' as TohNavigationTab,
          label: 'System Overview',
          subtitle: 'Executive Pipeline',
          icon: Layers,
          tag: 'SYS 00'
        },
        {
          id: 'staff-daily-log' as TohNavigationTab,
          label: 'Staff Daily Standup',
          subtitle: 'Priorities & Productivity',
          icon: ClipboardCheck,
          tag: 'OPS'
        },
        {
          id: 'analytics' as TohNavigationTab,
          label: 'Performance Analytics',
          subtitle: 'Readiness & Utilization',
          icon: TrendingUp,
          tag: 'Live Charts'
        },
        {
          id: 'crm' as TohNavigationTab,
          label: 'Student CRM',
          subtitle: '8-Stage Lifecycle Board',
          icon: Users,
          badge: students.length.toString(),
          tag: 'SYS 04'
        },
        {
          id: 'intake' as TohNavigationTab,
          label: 'Intake Submissions',
          subtitle: 'Candidate Entry Hub',
          icon: ClipboardList,
          tag: 'SYS 01'
        },
        {
          id: 'scoring' as TohNavigationTab,
          label: '70-Pt Scoring Engine',
          subtitle: 'Diagnostic & Triage',
          icon: Award,
          tag: 'SYS 02'
        },
      ]
    },
    {
      groupTitle: 'Matching & Preparation',
      items: [
        {
          id: 'preparation' as TohNavigationTab,
          label: 'Preparation Tracks',
          subtitle: 'Transformation Workflow',
          icon: Repeat,
          tag: 'SYS 03'
        },
        {
          id: 'opportunities-workspace' as TohNavigationTab,
          label: 'Opportunities Hub',
          subtitle: 'Uploads & Aligned Matching',
          icon: Briefcase,
          tag: 'Matching'
        },
        {
          id: 'partner-packets' as TohNavigationTab,
          label: 'Partner Packets',
          subtitle: 'Zero-Chaos Dossiers',
          icon: Send,
          tag: 'SYS 05'
        },
      ]
    },
    {
      groupTitle: 'Infrastructure & Growth',
      items: [
        {
          id: 'database-portal' as TohNavigationTab,
          label: 'Backend & Portals',
          subtitle: 'DB Explorer & Embed Codes',
          icon: Database,
          tag: 'Data/API'
        },
        {
          id: 'proof-system' as TohNavigationTab,
          label: 'Proof Vault',
          subtitle: 'Compounding Growth Engine',
          icon: CheckCircle2,
          tag: 'SYS 06'
        },
        {
          id: 'build-roadmap' as TohNavigationTab,
          label: '4-Week Roadmap',
          subtitle: 'Infrastructure Build Order',
          icon: CalendarClock,
          tag: '2026'
        }
      ]
    }
  ];

  return (
    <aside id="toh-sidebar" className="w-[280px] h-full bg-[#0B1120] text-slate-100 flex flex-col border-r border-slate-800 shrink-0 select-none">
      {/* Brand & Auth Header */}
      <div className="p-4 border-b border-slate-800 bg-[#070B14] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center text-white font-black text-sm tracking-wider shadow-md shadow-sky-500/20">
              T
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base text-white tracking-tight">TIRI</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" /> OPS
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Internal Operations Workspace</p>
            </div>
          </div>
        </div>

        {/* Current Authenticated Staff Pill */}
        {currentStaff && (
          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] flex items-center justify-center shrink-0">
                {currentStaff.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="truncate">
                <div className="text-[11px] font-bold text-white truncate">{currentStaff.name}</div>
                <div className="text-[9px] text-amber-400 font-semibold">{currentStaff.role}</div>
              </div>
            </div>

            {onOpenStaffInviteModal && (
              <button
                id="btn-sidebar-invite-staff"
                onClick={onOpenStaffInviteModal}
                className="p-1 rounded-lg bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 border border-amber-500/30 transition-colors"
                title="Admin Staff Access & Invite Center"
              >
                <UserPlus className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Switch to Public Platform Shortcut */}
        <button
          onClick={onSwitchToPublic}
          className="w-full py-2 px-2.5 rounded-xl bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-500/30 hover:border-emerald-400/60 text-emerald-300 text-xs font-bold transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-2">
            <Globe2 className="w-3.5 h-3.5 text-emerald-400 group-hover:rotate-12 transition-transform" />
            <span>Open Public Student Portal</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-emerald-400/70" />
        </button>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto p-3 space-y-5">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {group.groupTitle}
            </div>

            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                    isActive
                      ? 'bg-sky-600 text-white font-semibold shadow-md shadow-sky-600/30'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <div className="truncate">
                      <div className="text-xs font-semibold truncate leading-tight">{item.label}</div>
                      <div className={`text-[10px] truncate ${isActive ? 'text-sky-100' : 'text-slate-400'}`}>
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {item.badge && (
                      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive ? 'bg-white text-sky-900' : 'bg-slate-800 text-sky-400'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    <span className={`text-[9px] font-mono px-1 py-0.5 rounded ${
                      isActive ? 'bg-sky-700 text-sky-100' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.tag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ))}

        {/* Real-time Readiness Distribution */}
        <div className="pt-2 border-t border-slate-800/80 px-2 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span>Readiness Tiers</span>
            <span>{students.length} Total</span>
          </div>

          <div className="grid grid-cols-5 gap-1 text-center">
            {(['T1', 'T2', 'T3', 'T4', 'T5'] as ReadinessTierCode[]).map((tCode) => {
              const tier = READINESS_TIERS[tCode];
              const count = tierCounts[tCode];
              return (
                <div
                  key={tCode}
                  className="p-1 rounded-lg bg-slate-800/60 border border-slate-700/50"
                  title={`${tier.name} (${count} students)`}
                >
                  <span className={`text-[9px] font-bold block ${tier.textColor}`}>
                    {tCode}
                  </span>
                  <span className="text-xs font-black text-white">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer / AI Ops Trigger & Logout */}
      <div className="p-3 border-t border-slate-800 bg-[#070B14] space-y-2">
        <button
          onClick={() => onOpenCopilot('Run comprehensive pipeline check and summarize top candidates ready for submission.')}
          className="w-full py-2 px-3 rounded-xl bg-indigo-950/80 border border-indigo-500/30 hover:border-indigo-400 text-indigo-200 text-xs font-bold transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Launch AI Ops Assistant</span>
        </button>

        {onLogoutStaff && (
          <button
            onClick={onLogoutStaff}
            className="w-full py-1.5 px-3 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-slate-900 text-[11px] font-medium transition-colors flex items-center justify-center gap-1.5"
            title="Lock Workspace and Return to Public Platform"
          >
            <LogOut className="w-3 h-3" />
            <span>Lock Workspace (Log Out)</span>
          </button>
        )}
      </div>
    </aside>
  );
};
