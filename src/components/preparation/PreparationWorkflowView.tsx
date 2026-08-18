import React, { useState } from 'react';
import { 
  StudentRecord, 
  PreparationTrack, 
  PreparationService, 
  ReadinessTierCode,
  READINESS_TIERS 
} from '../../types/toh';
import { 
  Repeat, 
  CheckCircle2, 
  Clock, 
  UserCheck, 
  Sparkles, 
  ArrowRight, 
  FileText, 
  Linkedin, 
  PenTool, 
  FolderGit2, 
  Video, 
  Compass, 
  Briefcase, 
  MessageSquare, 
  Award, 
  Globe2, 
  Zap, 
  Layers,
  ChevronRight,
  Plus,
  ShieldCheck
} from 'lucide-react';

interface PreparationWorkflowViewProps {
  students: StudentRecord[];
  onUpdateStudentTrack: (studentId: string, track: PreparationTrack) => void;
  onToggleStudentService: (studentId: string, serviceName: string) => void;
  onUpgradeStudentScore: (studentId: string, scoreDelta: number, newTier: ReadinessTierCode) => void;
  onOpenCopilot: (prompt?: string) => void;
}

export const PreparationWorkflowView: React.FC<PreparationWorkflowViewProps> = ({
  students,
  onUpdateStudentTrack,
  onToggleStudentService,
  onUpgradeStudentScore,
  onOpenCopilot,
}) => {
  const [activeTabTrack, setActiveTabTrack] = useState<PreparationTrack>('Foundation');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || '');

  const activeStudent = students.find(s => s.id === selectedStudentId) || students[0];

  const trackServices: Record<PreparationTrack, { name: string; icon: any; category: string; description: string; priceFormatted: string }[]> = {
    Foundation: [
      { name: 'CV Optimisation & ATS Alignment', icon: FileText, category: 'Core Preparation', description: 'Restructure CV into single-page Harvard/Oxford standard with quantifiable metrics.', priceFormatted: '₦12,000' },
      { name: 'LinkedIn Brand & Headline Engineering', icon: Linkedin, category: 'Core Preparation', description: 'Optimize bio, headline, media links, and professional search visibility.', priceFormatted: '₦18,000' },
      { name: 'Statement of Purpose (SOP) Master Drafting', icon: PenTool, category: 'Core Preparation', description: '5-pillar narrative strategy: Academic rigor, research proof, and global impact.', priceFormatted: '₦25,000' },
      { name: 'Portfolio & Project Proof Architecture', icon: FolderGit2, category: 'Core Preparation', description: 'Organize GitHub repos, case studies, or design artifacts into proof assets.', priceFormatted: '₦15,000' },
    ],
    Intermediate: [
      { name: 'Technical & Behavioral Mock Interviews', icon: Video, category: 'Career Positioning', description: 'Simulate high-pressure panels with real-time feedback and video review.', priceFormatted: '₦20,000' },
      { name: 'Career Positioning & Niche Strategy', icon: Compass, category: 'Career Positioning', description: 'Align student background with underserved global opportunity niches.', priceFormatted: '₦15,000' },
      { name: 'Global Internship Preparation', icon: Briefcase, category: 'Career Positioning', description: 'Case study frameworks and operational problem-solving simulations.', priceFormatted: '₦20,000' },
      { name: 'Communication Coaching & Articulation', icon: MessageSquare, category: 'Career Positioning', description: 'Refine verbal clarity, tone, and confidence for international panels.', priceFormatted: '₦15,000' },
    ],
    Advanced: [
      { name: 'Fully-Funded Scholarship Architecture', icon: Award, category: 'Premium Fast-Track', description: 'End-to-end strategy for Rhodes, Mastercard, Erasmus, Gates, and Fulbright.', priceFormatted: '₦45,000' },
      { name: 'Global Application Support & Visa Packet', icon: Globe2, category: 'Premium Fast-Track', description: 'Consular documentation, sponsor letters, and international relocation support.', priceFormatted: '₦35,000' },
      { name: 'Premium Fast-Track Direct Routing', icon: Zap, category: 'Premium Fast-Track', description: 'Priority submission packet dispatch directly to partner executive directors.', priceFormatted: '₦95,000' },
      { name: 'Full Application Management & Liaison', icon: Layers, category: 'Premium Fast-Track', description: 'Dedicated TIRI account manager handling end-to-end portal submissions.', priceFormatted: '₦60,000' },
    ]
  };

  const filteredStudents = students.filter(s => s.assignedTrack === activeTabTrack);

  return (
    <div id="toh-prep-view" className="flex-1 overflow-y-auto bg-slate-50 p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-emerald-500 text-[10px] font-extrabold tracking-wider uppercase text-white">
                  SYSTEM 03
                </span>
                <span className="text-xs font-semibold text-slate-400">The Transformation Engine</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Internal Preparation Workflow
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                The gap between where a student is and where they need to be for a global opportunity is filled here — through structured preparation services delivered internally before any external submission.
              </p>
            </div>

            <button
              onClick={() => onOpenCopilot('Analyze our transformation pipeline and recommend coaches for students below Tier 3.')}
              className="self-start lg:self-center px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Prep Intelligence Assistant</span>
            </button>
          </div>
        </div>

        {/* Transformation Pipeline Visual Flow from Document */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
          <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            The Transformation Workflow Loop
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-center text-xs">
            <div className="p-3 rounded-xl bg-slate-100 border border-slate-200">
              <span className="font-extrabold text-slate-900 block">1. Student Enters</span>
              <span className="text-[10px] text-slate-500">TOH Intake Form</span>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
              <span className="font-extrabold text-indigo-900 block">2. Scoring Done</span>
              <span className="text-[10px] text-indigo-600">70-Pt Diagnostics</span>
            </div>
            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200">
              <span className="font-extrabold text-sky-900 block">3. Track Assigned</span>
              <span className="text-[10px] text-sky-600">3 Structured Tiers</span>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <span className="font-extrabold text-amber-900 block">4. Upgrade Loop</span>
              <span className="text-[10px] text-amber-600">Services Delivered</span>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <span className="font-extrabold text-emerald-900 block">5. Opportunity Ready</span>
              <span className="text-[10px] text-emerald-600">Partner Matching</span>
            </div>
          </div>
        </div>

        {/* Track Selector Tabs */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setActiveTabTrack('Foundation')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              activeTabTrack === 'Foundation'
                ? 'bg-white border-sky-500 shadow-md ring-2 ring-sky-500/20'
                : 'bg-white/80 border-slate-200 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black text-sky-600 uppercase tracking-wider">Foundation</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-sky-100 text-sky-800 font-bold">
                T1 & T2 Students
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-900">Core Preparation</h3>
            <p className="text-[11px] text-slate-500 mt-1">CV, LinkedIn, SOP drafting & portfolio building.</p>
          </button>

          <button
            onClick={() => setActiveTabTrack('Intermediate')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              activeTabTrack === 'Intermediate'
                ? 'bg-white border-indigo-500 shadow-md ring-2 ring-indigo-500/20'
                : 'bg-white/80 border-slate-200 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black text-indigo-600 uppercase tracking-wider">Intermediate</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-bold">
                T3 & T4 Students
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-900">Career Positioning</h3>
            <p className="text-[11px] text-slate-500 mt-1">Mock interviews, positioning strategy & coaching.</p>
          </button>

          <button
            onClick={() => setActiveTabTrack('Advanced')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              activeTabTrack === 'Advanced'
                ? 'bg-white border-purple-500 shadow-md ring-2 ring-purple-500/20'
                : 'bg-white/80 border-slate-200 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black text-purple-600 uppercase tracking-wider">Advanced</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-bold">
                T5 Fast-Track
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-900">Premium Fast-Track</h3>
            <p className="text-[11px] text-slate-500 mt-1">Scholarship strategy, global support & management.</p>
          </button>
        </div>

        {/* Active Track Services & Student Upgrade Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Active Services in this Track */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {activeTabTrack} Track Services ({trackServices[activeTabTrack].length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Internal interventions delivered before external partner submission
                  </p>
                </div>

                <span className="text-xs font-semibold text-slate-400">
                  {filteredStudents.length} Students Active
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {trackServices[activeTabTrack].map((service, index) => {
                  const Icon = service.icon;
                  const isCompletedByStudent = activeStudent?.servicesUsed.some(s => s.toLowerCase().includes(service.name.toLowerCase().slice(0, 5)));

                  return (
                    <div
                      key={index}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 space-y-2 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-lg bg-white border border-slate-200 text-slate-800 shadow-xs">
                            <Icon className="w-4 h-4 text-sky-600" />
                          </div>
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-black">
                            {service.priceFormatted}
                          </span>
                        </div>
                        <button
                          onClick={() => onToggleStudentService(activeStudent.id, service.name)}
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold transition-all ${
                            isCompletedByStudent
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                          }`}
                        >
                          {isCompletedByStudent ? '✓ Completed' : '+ Mark Delivered'}
                        </button>
                      </div>

                      <h4 className="text-xs font-bold text-slate-900">{service.name}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">{service.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Students Enrolled in this Track */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                Students in {activeTabTrack} Pipeline ({filteredStudents.length})
              </h3>

              {filteredStudents.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-400">
                  No students currently assigned to {activeTabTrack} track.
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredStudents.map(st => {
                    const isSelected = st.id === activeStudent?.id;
                    return (
                      <div
                        key={st.id}
                        onClick={() => setSelectedStudentId(st.id)}
                        className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-sky-50/70 border-sky-400 ring-1 ring-sky-400 shadow-xs'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                            {st.totalScore}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-slate-900">{st.fullName}</span>
                              <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${READINESS_TIERS[st.tier].badgeColor}`}>
                                {st.tier}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 truncate">{st.schoolName} • {st.courseDepartment}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-right">
                          <div className="hidden sm:block text-[11px] text-slate-400">
                            <span>Coach: {st.assignedStaff.split('(')[0]}</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Student Upgrade & Diagnostic Card */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-xs font-bold text-slate-900">Transformation Candidate</span>
                </div>
                <h4 className="text-sm font-black text-slate-900 mt-1">{activeStudent?.fullName}</h4>
                <p className="text-[11px] text-slate-500">{activeStudent?.id} • Assigned to {activeStudent?.assignedStaff}</p>
              </div>

              {/* Current Metrics */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Current Score:</span>
                  <span className="font-mono font-bold text-slate-900">{activeStudent?.totalScore} / 70</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Current Tier:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${activeStudent ? READINESS_TIERS[activeStudent.tier].badgeColor : ''}`}>
                    Tier {activeStudent?.tier}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Target Track:</span>
                  <span className="font-semibold text-sky-700">{activeStudent?.assignedTrack}</span>
                </div>
              </div>

              {/* Interactive Upgrade Simulation Action */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-900">Upgrade Readiness Score</div>
                <p className="text-[11px] text-slate-500">
                  After completing core services, elevate student score and unlock higher tier matching.
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onUpgradeStudentScore(activeStudent.id, +5, 'T4')}
                    className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-all"
                  >
                    +5 Pts (Upgrade)
                  </button>
                  <button
                    onClick={() => onUpgradeStudentScore(activeStudent.id, +12, 'T5')}
                    className="p-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 text-xs font-bold transition-all"
                  >
                    +12 Pts (Tier 5 Elite)
                  </button>
                </div>
              </div>

              {/* Operational Intelligence */}
              <div className="p-3 rounded-xl bg-slate-900 text-white text-[11px] space-y-1">
                <div className="text-slate-400 font-bold uppercase text-[9px]">Operational Notes:</div>
                <p className="text-slate-200 leading-snug">{activeStudent?.operationalNotes}</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
