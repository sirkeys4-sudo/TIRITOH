import React, { useState } from 'react';
import { 
  StudentRecord, 
  InternalOpportunityUpload, 
  ReadinessTierCode, 
  OpportunityInterest,
  READINESS_TIERS 
} from '../../types/toh';
import { 
  Plus, 
  Search, 
  Filter, 
  Briefcase, 
  Award, 
  GraduationCap, 
  Globe2, 
  CheckCircle2, 
  Users, 
  Send, 
  ArrowRight, 
  Sparkles, 
  Calendar, 
  ExternalLink, 
  Clock, 
  Eye, 
  Layers, 
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  FileText,
  DollarSign
} from 'lucide-react';

interface InternalOpportunitiesWorkspaceViewProps {
  students: StudentRecord[];
  opportunities: InternalOpportunityUpload[];
  onAddOpportunity: (opp: InternalOpportunityUpload) => void;
  onDispatchToStudent: (opportunityId: string, studentId: string) => void;
  onNavigateToPartnerPacket?: (studentId: string) => void;
  onOpenCopilot: (prompt?: string) => void;
}

export const InternalOpportunitiesWorkspaceView: React.FC<InternalOpportunitiesWorkspaceViewProps> = ({
  students,
  opportunities,
  onAddOpportunity,
  onDispatchToStudent,
  onNavigateToPartnerPacket,
  onOpenCopilot,
}) => {
  const [selectedOppId, setSelectedOppId] = useState<string>(opportunities[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [tierFilter, setTierFilter] = useState<string>('ALL');
  const [portalPreviewMode, setPortalPreviewMode] = useState<boolean>(false);
  const [previewStudentId, setPreviewStudentId] = useState<string>(students[0]?.id || '');
  
  // New Opportunity Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPartner, setNewPartner] = useState('');
  const [newCategory, setNewCategory] = useState<OpportunityInterest>('Scholarships');
  const [newReward, setNewReward] = useState('Full Tuition + Monthly Living Stipend');
  const [newMinTier, setNewMinTier] = useState<ReadinessTierCode>('T3');
  const [newDisciplines, setNewDisciplines] = useState('Computer Science, Engineering, Data Science');
  const [newDeadline, setNewDeadline] = useState('2026-05-30');
  const [newSlots, setNewSlots] = useState(10);
  const [newDescription, setNewDescription] = useState('');
  const [newLink, setNewLink] = useState('https://opportunity.portal.org');
  const [newRequirements, setNewRequirements] = useState('TOH 70-Pt Scorecard, 1-Page CV, Leadership Statement');

  // Dispatched tracking local state
  const [dispatchedMap, setDispatchedMap] = useState<Record<string, string[]>>({});

  const activeOpp = opportunities.find(o => o.id === selectedOppId) || opportunities[0];

  // Tier ranking helper for filtering
  const tierRank: Record<ReadinessTierCode, number> = {
    T1: 1,
    T2: 2,
    T3: 3,
    T4: 4,
    T5: 5,
  };

  // Filtered Opportunities List
  const filteredOpps = opportunities.filter(opp => {
    const q = (searchQuery || '').trim().toLowerCase();
    const matchesSearch = 
      !q ||
      (opp.title || '').toLowerCase().includes(q) ||
      (opp.partnerName || '').toLowerCase().includes(q) ||
      (opp.targetDisciplines || []).some(d => (d || '').toLowerCase().includes(q));
    const matchesCategory = categoryFilter === 'ALL' || opp.category === categoryFilter;
    const matchesTier = tierFilter === 'ALL' || opp.minTierRequired === tierFilter;
    return matchesSearch && matchesCategory && matchesTier;
  });

  // Calculate Aligned Students for the Active Opportunity
  const getAlignedStudents = (opp: InternalOpportunityUpload) => {
    if (!opp) return [];
    return students.map(student => {
      let score = 0;
      const reasons: string[] = [];

      // 1. Tier Match (Weight: 45%)
      const reqRank = tierRank[opp.minTierRequired] || 3;
      const studRank = tierRank[student.tier] || 1;
      if (studRank >= reqRank) {
        score += 45;
        reasons.push(`Tier ${student.tier} meets min required (${opp.minTierRequired})`);
      } else {
        score += Math.max(0, 45 - (reqRank - studRank) * 20);
        reasons.push(`Tier ${student.tier} is below recommended (${opp.minTierRequired})`);
      }

      // 2. Category / Opportunity Interest Match (Weight: 30%)
      if ((student.opportunityInterests || []).includes(opp.category)) {
        score += 30;
        reasons.push(`Direct interest in ${opp.category}`);
      } else {
        score += 10;
      }

      // 3. Discipline / Department Match (Weight: 25%)
      const dept = (student.courseDepartment || '').toLowerCase();
      const matchesDept = (opp.targetDisciplines || []).some(d => {
        const disc = (d || '').toLowerCase();
        return dept.includes(disc) || disc.includes(dept);
      });
      if (matchesDept) {
        score += 25;
        reasons.push(`Academic major aligns (${student.courseDepartment})`);
      } else {
        score += 5;
      }

      const isDispatched = (dispatchedMap[opp.id] || []).includes(student.id);

      return {
        student,
        matchScore: Math.min(100, score),
        reasons,
        isDispatched
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
  };

  const alignedCandidates = activeOpp ? getAlignedStudents(activeOpp) : [];

  const handleCreateOpportunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPartner) return;

    const created: InternalOpportunityUpload = {
      id: `INT-OPP-00${opportunities.length + 1}`,
      title: newTitle,
      partnerName: newPartner,
      category: newCategory,
      rewardValue: newReward || 'Full Funding / Competitive Grant',
      minTierRequired: newMinTier,
      targetDisciplines: newDisciplines.split(',').map(s => s.trim()).filter(Boolean),
      deadline: newDeadline || '2026-06-30',
      slotsAvailable: Number(newSlots) || 5,
      description: newDescription || 'High-leverage opportunity curated specifically for qualified TOH scholars.',
      applicationLink: newLink || 'https://tiri.io/opportunities',
      packetRequirements: newRequirements.split(',').map(s => s.trim()).filter(Boolean),
      status: 'Open',
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddOpportunity(created);
    setSelectedOppId(created.id);
    setShowAddModal(false);

    // Reset Form
    setNewTitle('');
    setNewPartner('');
    setNewDescription('');
  };

  const handleDispatch = (oppId: string, studentId: string) => {
    onDispatchToStudent(oppId, studentId);
    setDispatchedMap(prev => ({
      ...prev,
      [oppId]: [...(prev[oppId] || []), studentId]
    }));
  };

  const handleBulkDispatchTop = () => {
    if (!activeOpp) return;
    const topCandidates = alignedCandidates.filter(c => c.matchScore >= 75 && !c.isDispatched);
    topCandidates.forEach(c => {
      handleDispatch(activeOpp.id, c.student.id);
    });
  };

  // Student Candidate View Mode Helpers
  const previewStudent = students.find(s => s.id === previewStudentId) || students[0];
  const studentMatchedOpps = previewStudent ? opportunities.filter(opp => {
    const isTierEligible = tierRank[previewStudent.tier] >= tierRank[opp.minTierRequired];
    const isCategoryMatched = previewStudent.opportunityInterests.includes(opp.category);
    return isTierEligible || isCategoryMatched;
  }) : [];

  return (
    <div id="toh-opportunities-workspace" className="flex-1 overflow-y-auto bg-slate-50 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Workspace Banner & Mode Switcher */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 lg:p-8 border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-sky-500/15 to-transparent pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-sky-500 text-white text-[10px] font-extrabold tracking-wider uppercase">
                  INTERNAL WORKSPACE
                </span>
                <span className="text-xs text-slate-400 font-semibold">Live Opportunity Pipeline & Alignment Engine</span>
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight">
                Opportunity Uploads & Candidate Alignment Hub
              </h2>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                Upload verified scholarships, remote fellowships, and partner roles. Our algorithmic alignment engine automatically matches qualified scholars by readiness tier, academic discipline, and career path.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {/* Perspective Toggle: Admin Upload vs Candidate Portal Preview */}
              <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700">
                <button
                  onClick={() => setPortalPreviewMode(false)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    !portalPreviewMode ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Admin Workspace
                </button>
                <button
                  onClick={() => setPortalPreviewMode(true)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    portalPreviewMode ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Student Portal View</span>
                </button>
              </div>

              {!portalPreviewMode && (
                <button
                  id="btn-upload-opportunity"
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow-md shadow-sky-500/25 flex items-center gap-1.5 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Upload Opportunity</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* MODE A: ADMIN WORKSPACE & ALIGNMENT MATCHER */}
        {!portalPreviewMode ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Opportunities Catalog & Filter (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Search & Filters */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search opportunity title, partner, or discipline..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="p-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 font-semibold"
                  >
                    <option value="ALL">All Categories ({opportunities.length})</option>
                    <option value="Scholarships">Scholarships</option>
                    <option value="Remote Jobs">Remote Jobs</option>
                    <option value="Tech Opportunities">Tech Opportunities</option>
                    <option value="Research Opportunities">Research</option>
                  </select>

                  <select
                    value={tierFilter}
                    onChange={(e) => setTierFilter(e.target.value)}
                    className="p-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 font-semibold"
                  >
                    <option value="ALL">All Min Tiers</option>
                    <option value="T3">Min Tier 3 (36+ pts)</option>
                    <option value="T4">Min Tier 4 (51+ pts)</option>
                    <option value="T5">Min Tier 5 (61+ pts)</option>
                  </select>
                </div>
              </div>

              {/* Opportunities List Cards */}
              <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
                {filteredOpps.map(opp => {
                  const isSelected = selectedOppId === opp.id;
                  const tierInfo = READINESS_TIERS[opp.minTierRequired];
                  const matchCount = getAlignedStudents(opp).filter(c => c.matchScore >= 70).length;

                  return (
                    <div
                      key={opp.id}
                      onClick={() => setSelectedOppId(opp.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2.5 ${
                        isSelected
                          ? 'bg-white border-sky-500 shadow-md ring-2 ring-sky-500/10'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                          {opp.category}
                        </span>
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded ${tierInfo.badgeColor}`}>
                          Min {opp.minTierRequired}
                        </span>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-slate-900 leading-snug">{opp.title}</h4>
                        <p className="text-[11px] text-slate-500 font-medium">{opp.partnerName}</p>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-600 bg-slate-50 p-2 rounded-xl border border-slate-100">
                        <span className="font-semibold text-emerald-700">{opp.rewardValue}</span>
                        <span className="text-[10px] text-slate-400 font-mono">Due {opp.deadline}</span>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[11px]">
                        <span className="text-slate-500 font-semibold">
                          <strong className="text-sky-600">{matchCount}</strong> Aligned Candidates
                        </span>
                        <span className="text-sky-600 font-bold flex items-center gap-1">
                          <span>Inspect Alignment</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Right Column: Opportunity Dossier & Live Candidate Alignment (7 Cols) */}
            <div className="lg:col-span-7 space-y-5">
              {activeOpp ? (
                <>
                  {/* Opportunity Details Box */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
                            {activeOpp.id}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                            {activeOpp.status} ({activeOpp.slotsAvailable} Slots Available)
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900">{activeOpp.title}</h3>
                        <p className="text-xs text-sky-600 font-semibold">{activeOpp.partnerName}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={handleBulkDispatchTop}
                          className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Dispatch to Top Aligned ({alignedCandidates.filter(c => c.matchScore >= 75 && !c.isDispatched).length})</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase">Reward / Value</span>
                        <div className="font-bold text-emerald-700 truncate mt-0.5">{activeOpp.rewardValue}</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase">Min Readiness</span>
                        <div className="font-bold text-slate-900 mt-0.5">Tier {activeOpp.minTierRequired} (36-70 pts)</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase">Submission Deadline</span>
                        <div className="font-bold text-slate-900 mt-0.5">{activeOpp.deadline}</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase">Official Portal</span>
                        <a 
                          href={activeOpp.applicationLink} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="font-bold text-sky-600 hover:underline flex items-center gap-1 mt-0.5"
                        >
                          <span>Portal Link</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {/* Target Disciplines */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-700 uppercase">Target Academic Disciplines:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeOpp.targetDisciplines.map((disc, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[11px] font-semibold border border-indigo-200">
                            {disc}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                      {activeOpp.description}
                    </p>
                  </div>

                  {/* Aligned Candidate Matching Engine Table */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          Automated Candidate Alignment Roster ({alignedCandidates.length} Evaluated)
                        </h4>
                        <p className="text-xs text-slate-500">
                          Candidates sorted by algorithmic fit score based on 70-point readiness, discipline, and interest.
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                        Auto-Matcher Live
                      </span>
                    </div>

                    <div className="space-y-3">
                      {alignedCandidates.map(({ student, matchScore, reasons, isDispatched }) => {
                        const tierInfo = READINESS_TIERS[student.tier];
                        const isHighFit = matchScore >= 75;

                        return (
                          <div
                            key={student.id}
                            className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                              isHighFit ? 'bg-sky-50/30 border-sky-200' : 'bg-slate-50/50 border-slate-200'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-slate-900">{student.fullName}</span>
                                <span className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded ${tierInfo.badgeColor}`}>
                                  {student.tier} ({student.totalScore}/70)
                                </span>
                                <span className="text-[10px] font-mono text-slate-400">{student.id}</span>
                              </div>
                              <p className="text-[11px] text-slate-500">
                                {student.schoolName} • {student.courseDepartment} ({student.currentLevel})
                              </p>

                              {/* Reasons chips */}
                              <div className="flex flex-wrap gap-1 pt-1">
                                {reasons.map((r, i) => (
                                  <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-white text-slate-600 border border-slate-200 font-medium">
                                    ✓ {r}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                              <div className="text-right">
                                <div className={`text-sm font-black ${isHighFit ? 'text-sky-600' : 'text-slate-600'}`}>
                                  {matchScore}% Fit
                                </div>
                                <span className="text-[10px] text-slate-400 block">
                                  {isHighFit ? 'High Alignment' : 'Partial Fit'}
                                </span>
                              </div>

                              {isDispatched ? (
                                <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Dispatched</span>
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleDispatch(activeOpp.id, student.id)}
                                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1 transition-all"
                                >
                                  <Send className="w-3 h-3" />
                                  <span>Dispatch</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : null}
            </div>

          </div>
        ) : (
          /* MODE B: STUDENT CANDIDATE PORTAL PREVIEW */
          <div className="space-y-6">
            
            {/* Student Persona Selector */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Candidate Perspective Simulator</span>
                <h3 className="text-sm font-bold text-slate-900">
                  Simulating Student Portal for: <span className="text-sky-600">{previewStudent.fullName}</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Tier {previewStudent.tier} Candidate ({previewStudent.totalScore}/70) • {previewStudent.courseDepartment} at {previewStudent.schoolName}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-700">Switch Student:</span>
                <select
                  value={previewStudentId}
                  onChange={(e) => setPreviewStudentId(e.target.value)}
                  className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 font-semibold"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.tier} • {s.totalScore}/70 • {s.courseDepartment})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Candidate Matched Opportunities Feed */}
            <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Curated Opportunities Tailored to Your Readiness Tier
                  </h3>
                  <p className="text-xs text-slate-500">
                    Opportunities unlocked because your verified 70-point readiness diagnostic meets international partner thresholds.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 font-bold text-xs">
                  {studentMatchedOpps.length} Matches Unlocked
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {studentMatchedOpps.map(opp => {
                  const isEligible = tierRank[previewStudent.tier] >= tierRank[opp.minTierRequired];
                  return (
                    <div
                      key={opp.id}
                      className={`p-5 rounded-2xl border transition-all space-y-3 ${
                        isEligible
                          ? 'bg-white border-slate-200 hover:border-sky-300 shadow-xs'
                          : 'bg-slate-50/70 border-slate-200 opacity-70'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700">
                          {opp.category}
                        </span>
                        {isEligible ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Tier Verified</span>
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                            Upgrade to {opp.minTierRequired}
                          </span>
                        )}
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{opp.title}</h4>
                        <p className="text-xs text-slate-500 font-semibold">{opp.partnerName}</p>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-emerald-700">
                        {opp.rewardValue}
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2">
                        {opp.description}
                      </p>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400 font-mono">Deadline: {opp.deadline}</span>
                        <a
                          href={opp.applicationLink}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1"
                        >
                          <span>Apply with TOH Dossier</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* Upload Opportunity Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-xl w-full p-6 border border-slate-200 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Upload New Opportunity</h3>
                  <p className="text-xs text-slate-500">Post verified scholarship, fellowship, or remote opportunity into internal workspace.</p>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-slate-700 text-sm font-bold p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateOpportunity} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Opportunity Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gates Cambridge Scholarship (Full Funding)"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Partner / Institution *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. University of Cambridge / Bill & Melinda Gates"
                      value={newPartner}
                      onChange={(e) => setNewPartner(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e: any) => setNewCategory(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white"
                    >
                      <option value="Scholarships">Scholarships</option>
                      <option value="Remote Jobs">Remote Jobs</option>
                      <option value="Tech Opportunities">Tech Opportunities</option>
                      <option value="Internships">Internships</option>
                      <option value="Research Opportunities">Research</option>
                      <option value="Graduate Programs">Graduate Programs</option>
                      <option value="Study Abroad">Study Abroad</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Reward / Grant Value</label>
                    <input
                      type="text"
                      placeholder="e.g. £55,000 Total Award + Flights"
                      value={newReward}
                      onChange={(e) => setNewReward(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Min Required Readiness Tier</label>
                    <select
                      value={newMinTier}
                      onChange={(e: any) => setNewMinTier(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white font-bold"
                    >
                      <option value="T1">Tier 1 (0-20 pts)</option>
                      <option value="T2">Tier 2 (21-35 pts)</option>
                      <option value="T3">Tier 3 (36-50 pts - Ready)</option>
                      <option value="T4">Tier 4 (51-60 pts - Competitive)</option>
                      <option value="T5">Tier 5 (61-70 pts - Elite)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Target Disciplines (Comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Computer Science, Public Health, Economics, Engineering"
                    value={newDisciplines}
                    onChange={(e) => setNewDisciplines(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Deadline Date</label>
                    <input
                      type="date"
                      value={newDeadline}
                      onChange={(e) => setNewDeadline(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Slots Available</label>
                    <input
                      type="number"
                      min={1}
                      value={newSlots}
                      onChange={(e) => setNewSlots(Number(e.target.value))}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Official Portal URL</label>
                  <input
                    type="url"
                    placeholder="https://partner.portal.edu/apply"
                    value={newLink}
                    onChange={(e) => setNewLink(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Description & Fit Criteria</label>
                  <textarea
                    rows={3}
                    placeholder="Describe program objectives, leadership requirements, and ideal candidate profile..."
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900"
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
                    className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow-md"
                  >
                    Save & Match Candidates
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
