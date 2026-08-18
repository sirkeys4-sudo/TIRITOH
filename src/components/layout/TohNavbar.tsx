import React from 'react';
import { TohNavigationTab } from '../../types/toh';
import { 
  Search, 
  PlusCircle, 
  Sparkles, 
  MessageSquare, 
  ShieldCheck, 
  Database,
  ExternalLink,
  ChevronRight,
  Globe2,
  Lock,
  ClipboardCheck,
  Keyboard
} from 'lucide-react';

interface TohNavbarProps {
  activeTab: TohNavigationTab;
  setActiveTab: (tab: TohNavigationTab) => void;
  onOpenSearch: () => void;
  onOpenCopilot: (prompt?: string) => void;
  onSwitchToPublic: () => void;
  onOpenCheckIn?: () => void;
  onOpenShortcutsHelp?: () => void;
}

export const TohNavbar: React.FC<TohNavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  onOpenCopilot,
  onSwitchToPublic,
  onOpenCheckIn,
  onOpenShortcutsHelp,
}) => {
  const getTabBreadcrumb = () => {
    switch (activeTab) {
      case 'overview':
        return { num: 'SYS 00', title: 'System Overview & Architecture Dashboard' };
      case 'staff-daily-log':
        return { num: 'STANDUP', title: 'Staff Daily Operational Standup & Productivity Log' };
      case 'analytics':
        return { num: 'ANALYTICS', title: 'Performance Analytics & Readiness Distribution Dashboard' };
      case 'intake':
        return { num: 'SYS 01', title: 'TOH Intake Form (Front-Door Intelligence Gathering)' };
      case 'scoring':
        return { num: 'SYS 02', title: 'Readiness Scoring Engine (70-Point Diagnostic)' };
      case 'preparation':
        return { num: 'SYS 03', title: 'Internal Preparation Workflow (Transformation Engine)' };
      case 'crm':
        return { num: 'SYS 04', title: 'Student CRM (Operational Brain & Lifecycle Tracking)' };
      case 'opportunities-workspace':
        return { num: 'HUB', title: 'Opportunities Workspace (Partner Uploads & Matcher)' };
      case 'partner-packets':
        return { num: 'SYS 05', title: 'Partner Submission Workflow (Structured Candidate Packets)' };
      case 'proof-system':
        return { num: 'SYS 06', title: 'Success Documentation System (Compounding Growth Engine)' };
      case 'database-portal':
        return { num: 'DATA & API', title: 'Backend Database Explorer & Partner Portal Embeds' };
      case 'build-roadmap':
        return { num: 'ROADMAP', title: '4-Week Execution Sequence & Infrastructure Build Order' };
      default:
        return { num: 'OPS', title: 'Internal Operations' };
    }
  };

  const breadcrumb = getTabBreadcrumb();

  return (
    <header id="toh-navbar" className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between z-20 shrink-0">
      {/* Active System Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-[11px] font-bold tracking-wider shrink-0">
          <Lock className="w-3 h-3 text-amber-400" />
          <span>{breadcrumb.num}</span>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        <h1 className="text-sm md:text-base font-bold text-slate-900 truncate">
          {breadcrumb.title}
        </h1>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Switch to Public Student Portal Button */}
        <button
          id="btn-nav-switch-to-public"
          onClick={onSwitchToPublic}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300/80 transition-all shadow-xs"
          title="Open student-facing public portal view"
        >
          <Globe2 className="w-3.5 h-3.5 text-emerald-600" />
          <span className="hidden sm:inline">View Public Student Portal</span>
          <span className="sm:hidden">Public</span>
        </button>

        {/* Staff Daily Standup Check-In */}
        {onOpenCheckIn && (
          <button
            id="btn-nav-staff-checkin"
            onClick={onOpenCheckIn}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold border border-indigo-200 transition-all shadow-xs active:scale-98"
            title="Open Staff Daily Priorities & Roadblocks Check-In (HotKey: D)"
          >
            <ClipboardCheck className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">Daily Standup</span>
            <kbd className="hidden lg:inline-block px-1 py-0.2 rounded bg-indigo-100/80 text-[9px] font-mono text-indigo-700">D</kbd>
          </button>
        )}

        {/* Keyboard Shortcuts Help */}
        {onOpenShortcutsHelp && (
          <button
            id="btn-nav-shortcuts-help"
            onClick={onOpenShortcutsHelp}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors"
            title="Keyboard Shortcuts Guide (HotKey: H)"
          >
            <Keyboard className="w-4 h-4 text-slate-500" />
          </button>
        )}

        {/* Quick Search */}
        <button
          id="btn-global-search"
          onClick={onOpenSearch}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-medium transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <span>Search CRM & Packets</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-mono text-slate-400">
            S / ⌘K
          </kbd>
        </button>

        {/* New Intake Button */}
        <button
          id="btn-nav-new-intake"
          onClick={() => setActiveTab('intake')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm shadow-sky-600/20 transition-all active:scale-98"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">New Intake</span>
        </button>

        {/* AI Ops Trigger */}
        <button
          id="btn-nav-ai-assist"
          onClick={() => onOpenCopilot('Evaluate readiness scores and check candidate routing for new submissions.')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span className="hidden lg:inline">AI Co-Pilot</span>
        </button>

        <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

        {/* Organization Status Pill */}
        <div className="hidden lg:flex items-center gap-2 text-[11px] text-slate-600 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span className="font-semibold text-slate-900">TIRI Ops Live</span>
        </div>
      </div>
    </header>
  );
};
