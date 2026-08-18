import React, { useState } from 'react';
import { 
  SuccessProofRecord, 
  BuildWeekMilestone, 
  READINESS_TIERS,
  OpportunityInterest
} from '../../types/toh';
import { 
  Flame, 
  Sparkles, 
  Share2, 
  Award, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Layers, 
  Globe2, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Plus, 
  FileText, 
  Calendar, 
  Building2,
  DollarSign
} from 'lucide-react';

interface SuccessProofEngineViewProps {
  proofs: SuccessProofRecord[];
  roadmap: BuildWeekMilestone[];
  onAddProof: (proof: SuccessProofRecord) => void;
  onToggleMilestone: (weekNum: number, deliverableIndex: number) => void;
  onOpenCopilot: (prompt?: string) => void;
}

export const SuccessProofEngineView: React.FC<SuccessProofEngineViewProps> = ({
  proofs,
  roadmap,
  onAddProof,
  onToggleMilestone,
  onOpenCopilot,
}) => {
  const [activeTab, setActiveTab] = useState<'compounding' | 'proofs' | 'roadmap'>('compounding');
  const [selectedProof, setSelectedProof] = useState<SuccessProofRecord | null>(proofs[0] || null);

  // New Proof Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [opportunityWon, setOpportunityWon] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState<OpportunityInterest>('Scholarships');
  const [awardValueOrComp, setAwardValueOrComp] = useState('£50,000 Total Award');
  const [testimonial, setTestimonial] = useState('');
  const [initialScore, setInitialScore] = useState(38);
  const [finalScore, setFinalScore] = useState(67);
  const [beforeCvHighlights, setBeforeCvHighlights] = useState('Unstructured 3-page CV with no quantifiable achievements.');
  const [afterCvHighlights, setAfterCvHighlights] = useState('Harvard-standard 1-page CV with metrics, grants won, and peer reviews.');

  const compoundingChannels = [
    {
      num: '1',
      title: 'Marketing & Social Proof',
      desc: 'Case study posts, quotes, video testimonials, LinkedIn spotlights broadcast to all university channels.',
      icon: Share2,
      color: 'bg-sky-500 text-white',
    },
    {
      num: '2',
      title: 'Intake Fuel',
      desc: 'Live proof points embedded directly into the TOH Intake Form, dramatically increasing student conversion.',
      icon: TrendingUp,
      color: 'bg-indigo-500 text-white',
    },
    {
      num: '3',
      title: 'Partner Leverage',
      desc: 'Verifiable proof of candidate performance presented to global scholarship committees and partner directors.',
      icon: Building2,
      color: 'bg-emerald-500 text-white',
    },
    {
      num: '4',
      title: 'Preparation Fuel (Mentorship)',
      desc: 'Successful alumni return as specialized coaches, mock interviewers, and direct role models for current cohorts.',
      icon: Users,
      color: 'bg-purple-500 text-white',
    },
    {
      num: '5',
      title: 'Institutional Trust Asset',
      desc: 'Solidifies TIRI as the premier student advancement infrastructure across universities and student unions.',
      icon: ShieldCheck,
      color: 'bg-amber-500 text-white',
    },
    {
      num: '6',
      title: 'Revenue & Monetization Growth',
      desc: 'Higher verifiable placement rate compounds willingness to pay for premium preparation and fast-track systems.',
      icon: DollarSign,
      color: 'bg-rose-500 text-white',
    },
  ];

  const handleSaveProof = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !opportunityWon) return;

    const newProof: SuccessProofRecord = {
      id: `PRF-2026-${Math.floor(100 + Math.random() * 900)}`,
      studentName,
      studentId: `TOH-ALUMNI-${Math.floor(100 + Math.random() * 900)}`,
      photoUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(studentName)}&backgroundColor=059669`,
      opportunityWon,
      organization: organization || 'Global Enterprise',
      category,
      awardValueOrComp: awardValueOrComp || 'Full Funding',
      preparationServicesUsed: ['CV Optimisation & ATS Alignment', 'SOP Master Drafting', 'Mock Interviews'],
      timelineWeeks: 8,
      initialTier: 'T2',
      finalTier: 'T5',
      initialScore,
      finalScore,
      testimonial: testimonial || 'TIRI transformed my academic credentials into a winning global dossier.',
      beforeCvHighlights,
      afterCvHighlights,
      acceptanceProofSnippet: 'OFFICIAL SELECTION NOTICE: You have been selected for the award.',
      proofType: 'Fellowship Grant',
      verificationDate: new Date().toISOString().split('T')[0],
      featured: true
    };

    onAddProof(newProof);
    setSelectedProof(newProof);
    setShowAddModal(false);
    setActiveTab('proofs');
  };

  // Calculate roadmap progress across all weekly deliverables
  const allDeliverables = roadmap.flatMap(w => w.deliverables);
  const completedDeliverables = allDeliverables.filter(d => d.completed).length;
  const roadmapProgress = Math.round((completedDeliverables / Math.max(1, allDeliverables.length)) * 100);

  return (
    <div id="toh-proof-view" className="flex-1 overflow-y-auto bg-slate-50 p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* System Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-emerald-500 text-[10px] font-extrabold tracking-wider uppercase text-white">
                  SYSTEM 06 & ROADMAP
                </span>
                <span className="text-xs font-semibold text-slate-400">The Compounding Growth Loop</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Success Proof Engine & 30-Day Execution Roadmap
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                <strong className="text-emerald-400">Every success is not the end of a process — it is the beginning of the next cycle.</strong> When a student succeeds, that outcome is captured and deployed strategically across 6 channels to compound institutional leverage.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log New Success Proof</span>
              </button>
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('compounding')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'compounding'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            Compounding Loop (6 Channels)
          </button>
          <button
            onClick={() => setActiveTab('proofs')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'proofs'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            Success Case Studies ({proofs.length})
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'roadmap'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            30-Day Build Sequence ({roadmapProgress}%)
          </button>
        </div>

        {/* TAB 1: COMPOUNDING GROWTH LOOP */}
        {activeTab === 'compounding' && (
          <div className="space-y-6">
            
            {/* Compounding Visual Diagram */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    The 6 Strategic Deployment Channels
                  </h3>
                  <p className="text-xs text-slate-500">
                    How TOH transforms every student win into an exponential multiplier for new students, partners, and revenue.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-bold text-xs">
                  Active Growth Flywheel
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                {compoundingChannels.map((channel, i) => {
                  const Icon = channel.icon;
                  return (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className={`w-7 h-7 rounded-lg ${channel.color} flex items-center justify-center font-bold text-xs shadow-xs`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-400">CHANNEL 0{channel.num}</span>
                      </div>

                      <h4 className="text-xs font-bold text-slate-900">{channel.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">{channel.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Proof Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {proofs.map(proof => (
                <div key={proof.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {proof.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-700">{proof.awardValueOrComp}</span>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{proof.studentName}</h4>
                    <p className="text-[11px] font-semibold text-sky-600">{proof.opportunityWon}</p>
                  </div>

                  <p className="text-[11px] text-slate-600 italic bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    &ldquo;{proof.testimonial}&rdquo;
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-100">
                    <span>Score: {proof.initialScore} → {proof.finalScore}/70</span>
                    <span>{proof.verificationDate}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 2: SUCCESS CASE STUDIES */}
        {activeTab === 'proofs' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* List */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                Documented Placement Records
              </h3>

              {proofs.map(proof => {
                const isSelected = selectedProof?.id === proof.id;
                return (
                  <div
                    key={proof.id}
                    onClick={() => setSelectedProof(proof)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-1.5 ${
                      isSelected
                        ? 'bg-white border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{proof.studentName}</span>
                      <span className="text-[10px] font-bold text-emerald-700">{proof.awardValueOrComp}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">{proof.opportunityWon}</p>
                  </div>
                );
              })}
            </div>

            {/* Detailed Case Study Dossier */}
            <div className="lg:col-span-2">
              {selectedProof ? (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                    <div>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        {selectedProof.category} WIN
                      </span>
                      <h3 className="text-base font-bold text-slate-900 mt-1">{selectedProof.studentName}</h3>
                      <p className="text-xs text-sky-600 font-medium">{selectedProof.opportunityWon} • {selectedProof.organization}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-base font-black text-emerald-600">{selectedProof.awardValueOrComp}</span>
                      <p className="text-[10px] text-slate-400">{selectedProof.verificationDate}</p>
                    </div>
                  </div>

                  {/* Transformation Metrics */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Before TOH Prep</span>
                      <div className="text-sm font-bold text-slate-900 mt-0.5">Tier {selectedProof.initialTier} ({selectedProof.initialScore} / 70)</div>
                      <p className="text-[11px] text-slate-500 mt-1">{selectedProof.beforeCvHighlights}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                      <span className="text-[10px] font-bold text-emerald-700 block uppercase">After TOH Transformation</span>
                      <div className="text-sm font-bold text-emerald-950 mt-0.5">Tier {selectedProof.finalTier} ({selectedProof.finalScore} / 70)</div>
                      <p className="text-[11px] text-emerald-800 mt-1">{selectedProof.afterCvHighlights}</p>
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 uppercase">Student Testimonial</h4>
                    <p className="text-xs text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200 italic leading-relaxed">
                      &ldquo;{selectedProof.testimonial}&rdquo;
                    </p>
                  </div>

                  {/* Acceptance Proof Snippet */}
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 uppercase">Official Verification Proof ({selectedProof.proofType})</h4>
                    <div className="p-3 rounded-xl bg-slate-900 text-slate-200 font-mono text-xs leading-relaxed">
                      {selectedProof.acceptanceProofSnippet}
                    </div>
                  </div>

                  {/* Services Used */}
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 uppercase">Preparation Interventions Delivered</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProof.preparationServicesUsed.map((srv, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold">
                          ✓ {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

          </div>
        )}

        {/* TAB 3: 30-DAY BUILD SEQUENCE */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            
            {/* Roadmap Progress Overview */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    The 30-Day TOH Build Sequence (Weeks 1 to 4)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Execute iteratively across 4 clear weekly milestones as outlined in the TOH Infrastructure blueprint.
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-sky-600">{roadmapProgress}%</span>
                  <p className="text-[10px] text-slate-400">{completedDeliverables} of {allDeliverables.length} Deliverables</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-300"
                  style={{ width: `${roadmapProgress}%` }}
                ></div>
              </div>
            </div>

            {/* 4 Weekly Milestone Columns / Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {roadmap.map(milestone => (
                <div key={milestone.week} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-black uppercase text-sky-600">{milestone.title}</span>
                      <div className="text-[11px] font-semibold text-slate-800">{milestone.phaseName}</div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold">
                      {milestone.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {milestone.deliverables.map((deliv, delivIdx) => (
                      <div
                        key={delivIdx}
                        onClick={() => onToggleMilestone(milestone.week, delivIdx)}
                        className={`p-3 rounded-xl border flex items-start gap-2.5 cursor-pointer transition-all ${
                          deliv.completed
                            ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          deliv.completed ? 'bg-emerald-600 text-white' : 'border border-slate-300 bg-white text-transparent'
                        }`}>
                          ✓
                        </div>
                        <div>
                          <div className={`text-xs font-bold ${deliv.completed ? 'line-through opacity-80 text-emerald-900' : 'text-slate-900'}`}>
                            {deliv.name}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">{deliv.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Add Proof Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200">
              <h3 className="text-base font-bold text-slate-900">Log New Success Proof Record</h3>
              
              <form onSubmit={handleSaveProof} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Student Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ibrahim Abubakar"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Opportunity Won / Placed *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Full Commonwealth Shared Scholarship (MSc Data Science)"
                    value={opportunityWon}
                    onChange={(e) => setOpportunityWon(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                    <select
                      value={category}
                      onChange={(e: any) => setCategory(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-slate-900 bg-white"
                    >
                      <option value="Scholarships">Scholarships</option>
                      <option value="Internships">Internships</option>
                      <option value="Remote Jobs">Remote Jobs</option>
                      <option value="Study Abroad">Study Abroad</option>
                      <option value="Tech Opportunities">Tech Opportunities</option>
                      <option value="Graduate Programs">Graduate Programs</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Award Value / Grant</label>
                    <input
                      type="text"
                      placeholder="e.g. £65,000 Total Award"
                      value={awardValueOrComp}
                      onChange={(e) => setAwardValueOrComp(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Student Testimonial</label>
                  <textarea
                    rows={2}
                    placeholder="What did the student say about TIRI's preparation?"
                    value={testimonial}
                    onChange={(e) => setTestimonial(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-slate-900"
                  />
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-md"
                  >
                    Save & Deploy Proof
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
