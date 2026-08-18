import React, { useState } from 'react';
import { PublicPlatformTab } from '../../types/toh';
import { 
  Compass, 
  Award, 
  ClipboardList, 
  Briefcase, 
  Search, 
  CheckCircle, 
  ShieldCheck, 
  Lock, 
  ArrowRight,
  Menu,
  X,
  PhoneCall,
  Sparkles
} from 'lucide-react';

interface TohPublicNavbarProps {
  activeTab: PublicPlatformTab;
  setActiveTab: (tab: PublicPlatformTab) => void;
  onSwitchToInternal: () => void;
  onOpenBookingModal: (serviceName?: string) => void;
}

export const TohPublicNavbar: React.FC<TohPublicNavbarProps> = ({
  activeTab,
  setActiveTab,
  onSwitchToInternal,
  onOpenBookingModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PublicPlatformTab; label: string; icon: any; badge?: string }[] = [
    { id: 'explore', label: 'Opportunities', icon: Compass },
    { id: 'diagnostic-test', label: '70-Pt Diagnostic', icon: Award, badge: 'Free' },
    { id: 'apply-intake', label: 'Apply to Hub', icon: ClipboardList },
    { id: 'services-catalog', label: 'CV & Career Services', icon: Briefcase, badge: '₦12k' },
    { id: 'track-status', label: 'Track Status', icon: Search },
    { id: 'success-proof', label: 'Success Stories', icon: CheckCircle },
  ];

  return (
    <header id="public-navbar" className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Top Value Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-indigo-950 text-white px-4 py-1.5 text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-sky-500 text-slate-950 font-black text-[10px] uppercase tracking-wider">
              2026 Cohort
            </span>
            <span className="text-slate-200 truncate">
              🎯 Over ₦850M in Scholarships & Fellowships Open for African Talent
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenBookingModal('CV Optimisation & ATS Alignment')}
              className="hidden sm:inline-flex items-center gap-1 text-sky-300 hover:text-white font-semibold underline underline-offset-2 transition-colors"
            >
              Get ₦12,000 Oxford/Harvard CV Overhaul <ArrowRight className="w-3 h-3" />
            </button>
            <div className="h-3 w-px bg-slate-700 hidden sm:block"></div>
            {/* Direct Switch to Internal Ops */}
            <button
              id="btn-public-switch-to-internal"
              onClick={onSwitchToInternal}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-300 text-[10px] font-bold border border-amber-500/30 transition-colors"
              title="Switch to Internal TOH Operations & CRM Workspace"
            >
              <Lock className="w-2.5 h-2.5 text-amber-400" />
              <span>Staff / Ops Workspace</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Public Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Portal Identity */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('explore')} 
              className="flex items-center gap-2.5 group text-left focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
                T
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg text-slate-900 tracking-tight">TIRI</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-800 font-extrabold">
                    Student Portal
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium -mt-0.5">Opportunity & Placement Hub</p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-public-${link.id}`}
                  onClick={() => setActiveTab(link.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all relative ${
                    isActive
                      ? 'bg-sky-50 text-sky-700 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      link.badge === 'Free' 
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                    }`}>
                      {link.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-sky-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Callouts */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab('diagnostic-test')}
              className="px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Test My Readiness</span>
            </button>
            <button
              onClick={() => setActiveTab('apply-intake')}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 shadow-sm shadow-sky-600/20 active:scale-98 transition-all flex items-center gap-1.5"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-xl">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map(link => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-left ${
                    isActive
                      ? 'bg-sky-50 text-sky-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-sky-100 text-sky-800">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setActiveTab('apply-intake');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold text-center"
            >
              Apply to TIRI Opportunity Hub
            </button>
            <button
              onClick={() => {
                onSwitchToInternal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2 rounded-xl bg-slate-900 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Switch to Staff Ops Workspace</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
