import React, { useState, useEffect } from 'react';
import { 
  StudentRecord, 
  ScoreDimensions, 
  ReadinessTierCode, 
  READINESS_TIERS,
  PreparationTrack
} from '../../types/toh';
import { 
  Award, 
  Sparkles, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowUpRight, 
  Save, 
  UserCheck, 
  Layers, 
  FileText, 
  MessageSquare, 
  Linkedin, 
  Briefcase, 
  FolderGit2, 
  ShieldCheck, 
  Clock,
  Loader2,
  RefreshCw
} from 'lucide-react';

interface ReadinessScoringViewProps {
  students: StudentRecord[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
  onUpdateStudentScores: (studentId: string, scores: ScoreDimensions, notes?: string) => void;
  onRouteToPreparation: (studentId: string, track: PreparationTrack) => void;
  onOpenCopilot: (prompt?: string) => void;
}

export const ReadinessScoringView: React.FC<ReadinessScoringViewProps> = ({
  students,
  selectedStudentId,
  onSelectStudent,
  onUpdateStudentScores,
  onRouteToPreparation,
  onOpenCopilot,
}) => {
  const activeStudent = students.find(s => s.id === selectedStudentId) || students[0];

  const [scores, setScores] = useState<ScoreDimensions>(
    activeStudent?.scores || {
      cvQuality: 7,
      communication: 7,
      linkedInPresence: 6,
      experience: 6,
      portfolio: 7,
      professionalism: 8,
      responsiveness: 8,
    }
  );

  const [isAiEvaluating, setIsAiEvaluating] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<any>(null);
  const [operationalNotes, setOperationalNotes] = useState(activeStudent?.operationalNotes || '');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (activeStudent) {
      setScores(activeStudent.scores);
      setOperationalNotes(activeStudent.operationalNotes);
      setAiAnalysisResult(null);
      setIsSaved(false);
    }
  }, [activeStudent?.id]);

  const totalScore = 
    scores.cvQuality + 
    scores.communication + 
    scores.linkedInPresence + 
    scores.experience + 
    scores.portfolio + 
    scores.professionalism + 
    scores.responsiveness;

  const getCurrentTier = (score: number): { code: ReadinessTierCode; name: string; track: PreparationTrack } => {
    if (score >= 61) return { code: 'T5', name: 'Elite Candidate', track: 'Advanced' };
    if (score >= 51) return { code: 'T4', name: 'Competitive', track: 'Intermediate' };
    if (score >= 36) return { code: 'T3', name: 'Application-Ready', track: 'Intermediate' };
    if (score >= 21) return { code: 'T2', name: 'Developing', track: 'Foundation' };
    return { code: 'T1', name: 'Unprepared', track: 'Foundation' };
  };

  const currentTier = getCurrentTier(totalScore);

  const handleScoreChange = (dimension: keyof ScoreDimensions, value: number) => {
    setScores(prev => ({
      ...prev,
      [dimension]: value,
    }));
    setIsSaved(false);
  };

  const handleRunAiEvaluation = async () => {
    if (!activeStudent) return;
    setIsAiEvaluating(true);
    try {
      const res = await fetch('/api/evaluate-readiness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentData: activeStudent }),
      });
      const data = await res.json();
      if (data && data.scores) {
        setScores(data.scores);
        setAiAnalysisResult(data);
        if (data.operationalAssessment) {
          setOperationalNotes(prev => `${data.operationalAssessment}\n\n${prev}`);
        }
      }
    } catch (e) {
      console.error('Failed AI readiness evaluation', e);
    } finally {
      setIsAiEvaluating(false);
    }
  };

  const handleSaveScores = () => {
    if (!activeStudent) return;
    onUpdateStudentScores(activeStudent.id, scores, operationalNotes);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const dimensionsList = [
    {
      key: 'cvQuality' as keyof ScoreDimensions,
      name: '1. CV Quality',
      max: 10,
      icon: FileText,
      description: 'Presence, structure, professionalism, and relevance of CV to target opportunities.',
      color: 'text-sky-600 bg-sky-50',
    },
    {
      key: 'communication' as keyof ScoreDimensions,
      name: '2. Communication',
      max: 10,
      icon: MessageSquare,
      description: 'English language confidence, written communication quality, and clarity of expression.',
      color: 'text-indigo-600 bg-indigo-50',
    },
    {
      key: 'linkedInPresence' as keyof ScoreDimensions,
      name: '3. LinkedIn Presence',
      max: 10,
      icon: Linkedin,
      description: 'Profile completeness, headline quality, experience documentation, and connections.',
      color: 'text-blue-600 bg-blue-50',
    },
    {
      key: 'experience' as keyof ScoreDimensions,
      name: '4. Experience',
      max: 10,
      icon: Briefcase,
      description: 'Internship, leadership, volunteer, and extracurricular experience relative to opportunities.',
      color: 'text-amber-600 bg-amber-50',
    },
    {
      key: 'portfolio' as keyof ScoreDimensions,
      name: '5. Portfolio',
      max: 10,
      icon: FolderGit2,
      description: 'Quality and relevance of projects, work samples, or demonstrable skills output.',
      color: 'text-purple-600 bg-purple-50',
    },
    {
      key: 'professionalism' as keyof ScoreDimensions,
      name: '6. Professionalism',
      max: 10,
      icon: ShieldCheck,
      description: 'Presentation quality, responsiveness, seriousness, and overall impression.',
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      key: 'responsiveness' as keyof ScoreDimensions,
      name: '7. Responsiveness',
      max: 10,
      icon: Clock,
      description: 'Speed and quality of responses, reliability, and engagement with the onboarding process.',
      color: 'text-rose-600 bg-rose-50',
    },
  ];

  return (
    <div id="toh-scoring-view" className="flex-1 overflow-y-auto bg-slate-50 p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* System Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-indigo-600 text-[10px] font-extrabold tracking-wider uppercase text-white">
                  SYSTEM 02
                </span>
                <span className="text-xs font-semibold text-slate-400">The Qualification Engine & Filter</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                70-Point Readiness Scoring System
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Scores every student across seven dimensions — enabling intelligent routing, opportunity matching, premium preparation targeting, and partner leverage.
              </p>
            </div>

            {/* Candidate Selector */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <p className="text-[11px] text-slate-400">Selected Candidate</p>
                <select
                  id="select-candidate-scoring"
                  value={activeStudent?.id}
                  onChange={(e) => onSelectStudent(e.target.value)}
                  className="bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.tier} • {s.totalScore}/70)
                    </option>
                  ))}
                </select>
              </div>

              <button
                id="btn-run-ai-eval"
                onClick={handleRunAiEvaluation}
                disabled={isAiEvaluating}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all disabled:opacity-50"
              >
                {isAiEvaluating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Evaluating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-sky-200" />
                    <span>AI Auto-Scorer</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Live Scorecard & Tier Meter Banner */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-lg shadow-md">
                {totalScore}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900">{activeStudent?.fullName}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${READINESS_TIERS[currentTier.code].badgeColor}`}>
                    Tier {currentTier.code} • {currentTier.name}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {activeStudent?.schoolName} • {activeStudent?.courseDepartment} ({activeStudent?.currentLevel})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                id="btn-save-scoring"
                onClick={handleSaveScores}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSaved ? 'Score Saved in CRM!' : 'Update CRM Score'}</span>
              </button>

              <button
                id="btn-route-prep"
                onClick={() => onRouteToPreparation(activeStudent.id, currentTier.track)}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-sky-500/20 transition-all"
              >
                <span>Route to {currentTier.track} Track</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 5-Tier Visual Scale from Document */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Readiness Tier Progression</span>
              <span className="font-mono text-sky-600">{totalScore} / 70 Points ({Math.round((totalScore/70)*100)}%)</span>
            </div>

            {/* Scale Track */}
            <div className="grid grid-cols-5 gap-2">
              {(['T1', 'T2', 'T3', 'T4', 'T5'] as ReadinessTierCode[]).map((tCode) => {
                const tier = READINESS_TIERS[tCode];
                const isCurrent = currentTier.code === tCode;
                return (
                  <div
                    key={tCode}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      isCurrent
                        ? `${tier.bgLight} ${tier.borderLight} ring-2 ring-sky-500 shadow-sm`
                        : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <span className={`text-xs font-black ${tier.textColor}`}>{tCode}</span>
                      {isCurrent && <CheckCircle2 className={`w-3 h-3 ${tier.textColor}`} />}
                    </div>
                    <div className="text-[10px] font-bold text-slate-800 truncate">{tier.name}</div>
                    <div className="text-[9px] font-mono text-slate-500 mt-0.5">
                      {tier.minScore} - {tier.maxScore} pts
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 7 Scoring Dimensions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dimensionsList.map((dim) => {
            const Icon = dim.icon;
            const value = scores[dim.key];
            return (
              <div key={dim.key} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-lg ${dim.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{dim.name}</h4>
                      <p className="text-[10px] text-slate-400 line-clamp-1">{dim.description}</p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-black">
                    {value} / 10
                  </span>
                </div>

                <div className="space-y-1">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={value}
                    onChange={(e) => handleScoreChange(dim.key, Number(e.target.value))}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-slate-400 font-medium">
                    <span>1 (Weak / Unprepared)</span>
                    <span>5 (Moderate)</span>
                    <span>10 (Elite / Partner-Ready)</span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Operational Notes & AI Analysis Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  <span>Internal Operational Intelligence</span>
                </h4>
                {aiAnalysisResult && (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold border border-indigo-200">
                    AI Diagnostic Applied
                  </span>
                )}
              </div>

              <textarea
                rows={3}
                placeholder="Log weaknesses, strategic insights, or partner routing notes..."
                value={operationalNotes}
                onChange={(e) => setOperationalNotes(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />

              {aiAnalysisResult?.strengths && (
                <div className="pt-2 text-[11px] space-y-1">
                  <div className="font-bold text-emerald-700">Identified Strengths:</div>
                  <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                    {aiAnalysisResult.strengths.map((st: string, idx: number) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              onClick={() => onOpenCopilot(`Create a tailored 3-week upgrade roadmap for ${activeStudent.fullName} to increase score from ${totalScore}/70 to 65+/70.`)}
              className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Ask AI Co-Pilot for Upgrade Strategy</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
