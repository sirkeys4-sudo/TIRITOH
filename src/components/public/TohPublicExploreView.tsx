import React, { useState } from 'react';
import { 
  PartnerOpportunity, 
  InternalOpportunityUpload, 
  OpportunityInterest,
  READINESS_TIERS,
  ReadinessTierCode
} from '../../types/toh';
import { 
  Search, 
  Filter, 
  Sparkles, 
  Award, 
  Briefcase, 
  Calendar, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  Zap, 
  Globe2, 
  DollarSign, 
  BookOpen, 
  Info,
  Check
} from 'lucide-react';

interface TohPublicExploreViewProps {
  partnerOpportunities: PartnerOpportunity[];
  internalOpportunities: InternalOpportunityUpload[];
  onSelectOpportunityToApply: (oppTitle: string) => void;
  onNavigateToDiagnostic: () => void;
  onNavigateToIntake: () => void;
  onNavigateToServices: () => void;
}

export const TohPublicExploreView: React.FC<TohPublicExploreViewProps> = ({
  partnerOpportunities,
  internalOpportunities,
  onSelectOpportunityToApply,
  onNavigateToDiagnostic,
  onNavigateToIntake,
  onNavigateToServices,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('All');
  const [selectedTierFilter, setSelectedTierFilter] = useState<string>('All');
  const [selectedOppForEligibility, setSelectedOppForEligibility] = useState<{
    title: string;
    partner: string;
    minTier: ReadinessTierCode;
    reward: string;
    requirements: string[];
    description: string;
  } | null>(null);

  // Combine opportunities into unified public items
  const allPublicOpportunities = [
    ...internalOpportunities.map(o => ({
      id: o.id,
      title: o.title || 'Untitled Opportunity',
      partner: o.partnerName || 'Internal Partner',
      category: o.category || 'Scholarships',
      reward: o.rewardValue || 'Funded / Competitive Compensation',
      minTier: o.minTierRequired || 'T3',
      disciplines: o.targetDisciplines || ['Computer Science', 'Engineering'],
      deadline: o.deadline || '2026 Cohort',
      description: o.description || '',
      requirements: o.packetRequirements || ['Verified CV Dossier', 'Statement of Purpose'],
      type: 'Direct Internal Partner'
    })),
    ...partnerOpportunities.map(p => ({
      id: p.id,
      title: p.roleOrProgram || p.partnerName || 'Institutional Opportunity',
      partner: p.partnerName || 'Partner Network',
      category: p.category || 'Global Fellowship',
      reward: 'Fully Funded / Institutional Grant',
      minTier: p.minTierRequired || 'T3',
      disciplines: ['Computer Science', 'Engineering', 'Economics', 'Biomedical', 'Business / Finance'],
      deadline: p.deadline || '2026 Cohort',
      description: p.description || '',
      requirements: p.requirements || ['Verified CV Dossier', '70-Pt Diagnostic Scorecard', 'Statement of Purpose'],
      type: 'Verified Institutional Network'
    }))
  ];

  // Filtered List with null-safe access
  const filteredOpportunities = allPublicOpportunities.filter(item => {
    const q = (searchQuery || '').trim().toLowerCase();
    const title = (item.title || '').toLowerCase();
    const partner = (item.partner || '').toLowerCase();
    const description = (item.description || '').toLowerCase();

    const matchesSearch = 
      !q ||
      title.includes(q) ||
      partner.includes(q) ||
      description.includes(q);

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesTier = selectedTierFilter === 'All' || item.minTier === selectedTierFilter;
    const matchesDiscipline = selectedDiscipline === 'All' || (item.disciplines || []).some(d => (d || '').toLowerCase().includes((selectedDiscipline || '').toLowerCase()));

    return matchesSearch && matchesCategory && matchesTier && matchesDiscipline;
  });

  const categories = [
    'All',
    'Fully Funded Scholarships',
    'Tech Fellowships & Residencies',
    'Global Internships',
    'Research & Innovation Grants',
    'High-Income Remote Roles'
  ];

  const disciplines = [
    'All',
    'Computer Science',
    'Engineering',
    'Business / Finance',
    'Economics',
    'Health / Biotech',
    'Law & Policy'
  ];

  return (
    <div id="public-explore-view" className="space-y-12 pb-16">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A1128] via-[#101F42] to-[#1C2541] text-white p-6 sm:p-10 lg:p-14 shadow-2xl border border-slate-800">
        {/* Glow accents */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>TIRI OPPORTUNITY HUB • 2026 CANDIDATE PLATFORM</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Connecting African Talent to <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-300">Global Opportunities</span> & Placements.
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
            Access fully-funded international scholarships, corporate internships, and high-impact fellowships. We evaluate candidates with our proprietary <strong>70-Point Readiness Engine</strong> and prepare Harvard/Oxford-standard application dossiers.
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={onNavigateToDiagnostic}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-sky-500/25 active:scale-98 transition-all flex items-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>Take Free 70-Point Diagnostic</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onNavigateToIntake}
              className="px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-100 text-xs sm:text-sm font-bold border border-slate-700 transition-all flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Apply Directly to TOH</span>
            </button>

            <button
              onClick={onNavigateToServices}
              className="px-4 py-3 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 text-xs sm:text-sm font-bold border border-emerald-500/30 transition-all flex items-center gap-1.5"
            >
              <span>Get ₦12k ATS CV Overhaul</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-800/80">
            <div>
              <span className="text-xl sm:text-2xl font-black text-white">₦850M+</span>
              <p className="text-[11px] text-slate-400 font-medium">Unlocked Funding</p>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-sky-400">88.4%</span>
              <p className="text-[11px] text-slate-400 font-medium">T3+ Acceptance Rate</p>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-teal-400">12+</span>
              <p className="text-[11px] text-slate-400 font-medium">Global Partners</p>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-amber-400">48 hrs</span>
              <p className="text-[11px] text-slate-400 font-medium">CV Overhaul Turnaround</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-STEP STUDENT JOURNEY */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase text-sky-600 tracking-wider">How It Works</span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Your Fast-Track Pathway to Global Success</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Unlike standard job boards where thousands send blind applications, TIRI pre-scores, polishes, and delivers direct candidate packets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3 relative group hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-sky-600 text-white flex items-center justify-center font-black text-sm shadow-md shadow-sky-600/20">
              01
            </div>
            <h3 className="font-bold text-slate-900 text-base">Diagnostic Evaluation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Take our free 70-Point diagnostic across 7 criteria (Academic, ATS CV, Digital Footprint, Practical Proof, Leadership, SOP, and Domain Depth). Discover your exact Readiness Tier (T1 to T5).
            </p>
            <button
              onClick={onNavigateToDiagnostic}
              className="text-xs font-bold text-sky-600 hover:text-sky-700 inline-flex items-center gap-1"
            >
              Test readiness now <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3 relative group hover:border-emerald-300 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-black text-sm shadow-md shadow-emerald-600/20">
              02
            </div>
            <h3 className="font-bold text-slate-900 text-base">Targeted Preparation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upgrade your profile with our transparent ₦12,000 ATS CV optimization, SOP Master narrative coaching, and mock panel simulations to bridge any gaps and reach Tier 3+ status.
            </p>
            <button
              onClick={onNavigateToServices}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
            >
              View service packages <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3 relative group hover:border-indigo-300 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black text-sm shadow-md shadow-indigo-600/20">
              03
            </div>
            <h3 className="font-bold text-slate-900 text-base">Direct Dossier Dispatch</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Once verified, your structured Candidate Submission Packet is routed directly to partner decision-makers, scholarship panels, and tech executives with zero noise.
            </p>
            <button
              onClick={onNavigateToIntake}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
            >
              Submit intake profile <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </section>

      {/* OPPORTUNITY DISCOVERY FEED */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase text-sky-600 tracking-wider">Active Board</span>
            <h2 className="text-2xl font-extrabold text-slate-900">Explore Open Opportunities</h2>
            <p className="text-xs text-slate-500">
              Showing {filteredOpportunities.length} verified opportunities open for applications.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, partner, field..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="space-y-3">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Secondary Filters: Discipline & Tier */}
          <div className="flex flex-wrap items-center gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-700">Discipline:</span>
              <select
                value={selectedDiscipline}
                onChange={e => setSelectedDiscipline(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-1 font-medium text-slate-800 text-xs focus:outline-none"
              >
                {disciplines.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-700">Min Readiness Required:</span>
              <select
                value={selectedTierFilter}
                onChange={e => setSelectedTierFilter(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-1 font-medium text-slate-800 text-xs focus:outline-none"
              >
                <option value="All">All Tiers (T1 to T5)</option>
                <option value="T1">T1 - Unprepared</option>
                <option value="T2">T2 - Developing</option>
                <option value="T3">T3 - Application-Ready</option>
                <option value="T4">T4 - Competitive</option>
                <option value="T5">T5 - Global Elite</option>
              </select>
            </div>
          </div>
        </div>

        {/* Opportunity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOpportunities.map(opp => {
            const tierInfo = READINESS_TIERS[opp.minTier];
            return (
              <div
                key={opp.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-lg transition-all duration-200 flex flex-col justify-between space-y-4 group hover:border-sky-300"
              >
                <div className="space-y-3">
                  {/* Partner Badge & Category */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 font-bold text-[11px] border border-slate-200 truncate">
                      {opp.partner}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${tierInfo.badgeColor}`}>
                      Requires {opp.minTier}+
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-sky-600 transition-colors leading-snug line-clamp-2">
                    {opp.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {opp.description}
                  </p>

                  {/* Value / Reward */}
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-medium">Stipend / Value:</span>
                    <span className="font-black text-slate-900 text-xs text-emerald-700">
                      {opp.reward}
                    </span>
                  </div>

                  {/* Requirements Pills */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Fields:</span>
                    <div className="flex flex-wrap gap-1">
                      {opp.disciplines.slice(0, 3).map((disc, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-100">
                          {disc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedOppForEligibility(opp)}
                    className="flex-1 py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors text-center"
                  >
                    Check Fit
                  </button>

                  <button
                    onClick={() => onSelectOpportunityToApply(opp.title)}
                    className="flex-1 py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all shadow-sm shadow-sky-600/20 active:scale-98 text-center flex items-center justify-center gap-1"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredOpportunities.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 space-y-3">
            <Info className="w-8 h-8 text-slate-400 mx-auto" />
            <h4 className="font-bold text-slate-800">No opportunities match your filter criteria</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search query or tier filters to see more active scholarships and fellowships.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedDiscipline('All');
                setSelectedTierFilter('All');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* CV OPTIMIZATION CALLOUT BANNER */}
      <section className="rounded-2xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-emerald-800/40">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-black border border-emerald-500/30">
            <Zap className="w-3 h-3 text-emerald-400" />
            <span>VALUE-TRANSPARENT SERVICE</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            Is Your CV Getting Past 80%+ ATS Scanners?
          </h3>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            Most African students get filtered out automatically due to formatting and lack of quantifiable bullet points. Our <strong>₦12,000 Harvard/Oxford CV Overhaul</strong> delivers a verified, ATS-aligned dossier in 48 hours.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <div className="text-center sm:text-right">
            <span className="text-2xl font-black text-white">₦12,000</span>
            <span className="block text-[11px] text-emerald-300">Single Investment</span>
          </div>
          <button
            onClick={onNavigateToServices}
            className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/30 transition-all active:scale-98"
          >
            Upgrade My CV Now
          </button>
        </div>
      </section>

      {/* ELIGIBILITY MODAL */}
      {selectedOppForEligibility && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Eligibility Advisor</span>
                <h3 className="text-lg font-bold text-slate-900">{selectedOppForEligibility.title}</h3>
                <p className="text-xs text-slate-500">{selectedOppForEligibility.partner}</p>
              </div>
              <span className={`px-2.5 py-1 rounded-lg text-xs font-black ${READINESS_TIERS[selectedOppForEligibility.minTier].badgeColor}`}>
                Requires {selectedOppForEligibility.minTier}+
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold text-slate-800">What It Takes to Qualify:</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Candidates must achieve at least a <strong>{READINESS_TIERS[selectedOppForEligibility.minTier].minScore}+ / 70</strong> readiness score. This requires a verified ATS-compliant CV, proven domain project, and articulated purpose.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-800">Dossier Checklist:</h4>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {selectedOppForEligibility.requirements.map((req, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setSelectedOppForEligibility(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedOppForEligibility(null);
                  onSelectOpportunityToApply(selectedOppForEligibility.title);
                }}
                className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20"
              >
                Start Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
