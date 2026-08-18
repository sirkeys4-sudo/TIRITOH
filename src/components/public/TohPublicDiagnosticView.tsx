import React, { useState } from 'react';
import { 
  READINESS_TIERS, 
  ReadinessTierCode,
  ScoreDimensions
} from '../../types/toh';
import { 
  Award, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  HelpCircle, 
  TrendingUp, 
  Zap, 
  BookOpen, 
  FileText, 
  Linkedin, 
  PenTool, 
  Globe2,
  RefreshCw
} from 'lucide-react';

interface TohPublicDiagnosticViewProps {
  onApplyWithScore: (scores: ScoreDimensions, total: number, tier: ReadinessTierCode) => void;
  onNavigateToServices: () => void;
}

export const TohPublicDiagnosticView: React.FC<TohPublicDiagnosticViewProps> = ({
  onApplyWithScore,
  onNavigateToServices,
}) => {
  // 7 Dimensions (0-10 pts each)
  const [scores, setScores] = useState<ScoreDimensions>({
    academicScore: 7,
    cvScore: 5,
    digitalFootprintScore: 4,
    practicalProjectScore: 6,
    leadershipScore: 5,
    sopScore: 4,
    technicalSkillScore: 6,
  });

  const totalScore = 
    scores.academicScore +
    scores.cvScore +
    scores.digitalFootprintScore +
    scores.practicalProjectScore +
    scores.leadershipScore +
    scores.sopScore +
    scores.technicalSkillScore;

  // Determine Tier
  const getTier = (score: number): ReadinessTierCode => {
    if (score <= 20) return 'T1';
    if (score <= 35) return 'T2';
    if (score <= 50) return 'T3';
    if (score <= 60) return 'T4';
    return 'T5';
  };

  const currentTier = getTier(totalScore);
  const tierInfo = READINESS_TIERS[currentTier];

  const diagnosticRubric = [
    {
      key: 'academicScore' as keyof ScoreDimensions,
      name: '1. Academic Foundation & Class',
      icon: BookOpen,
      desc: 'First Class or Second Class Upper, academic awards, high transcript velocity.',
      options: [
        { val: 2, label: 'Lower Division / 3rd Class (0-2 pts)' },
        { val: 5, label: 'Second Class Upper / Mid GPA (3-6 pts)' },
        { val: 9, label: 'First Class / Top 5% of Department (7-10 pts)' },
      ]
    },
    {
      key: 'cvScore' as keyof ScoreDimensions,
      name: '2. CV & ATS Resume Structure',
      icon: FileText,
      desc: '1-page Oxford/Harvard format, quantifiable bullet points, 80%+ ATS parseability.',
      options: [
        { val: 2, label: 'Multi-page unformatted word doc (0-3 pts)' },
        { val: 5, label: 'Clean format but lacks metrics & keywords (4-6 pts)' },
        { val: 9, label: 'Harvard standard, metric-dense, ATS-tested (7-10 pts)' },
      ]
    },
    {
      key: 'digitalFootprintScore' as keyof ScoreDimensions,
      name: '3. LinkedIn & Professional Footprint',
      icon: Linkedin,
      desc: 'Complete headline, featured media, recommendations, active industry engagement.',
      options: [
        { val: 2, label: 'No LinkedIn or blank placeholder (0-2 pts)' },
        { val: 5, label: 'Basic profile with photo & education (3-6 pts)' },
        { val: 9, label: '500+ connections, media proof, rich creator profile (7-10 pts)' },
      ]
    },
    {
      key: 'practicalProjectScore' as keyof ScoreDimensions,
      name: '4. Practical Projects & Proof Artifacts',
      icon: Award,
      desc: 'Live GitHub repos, published case studies, design portfolios, or research papers.',
      options: [
        { val: 2, label: 'No public projects or portfolio (0-2 pts)' },
        { val: 5, label: 'Class assignments or school lab projects (3-6 pts)' },
        { val: 9, label: 'Production apps, open-source commits, or client work (7-10 pts)' },
      ]
    },
    {
      key: 'leadershipScore' as keyof ScoreDimensions,
      name: '5. Leadership & Community Impact',
      icon: Globe2,
      desc: 'Student government, NGO volunteering, club president, mentorship initiatives.',
      options: [
        { val: 2, label: 'No extracurricular or leadership roles (0-2 pts)' },
        { val: 5, label: 'Active club member or community volunteer (3-6 pts)' },
        { val: 9, label: 'Founded initiative, campus leader, award-winning lead (7-10 pts)' },
      ]
    },
    {
      key: 'sopScore' as keyof ScoreDimensions,
      name: '6. Statement of Purpose & Articulation',
      icon: PenTool,
      desc: 'Clear 5-pillar narrative: academic rigor, research focus, career vision, and societal impact.',
      options: [
        { val: 2, label: 'Generic template from internet (0-3 pts)' },
        { val: 5, label: 'Personal draft with passion but lacking rigor (4-6 pts)' },
        { val: 9, label: 'Master narrative, zero fluff, aligned with global standards (7-10 pts)' },
      ]
    },
    {
      key: 'technicalSkillScore' as keyof ScoreDimensions,
      name: '7. Technical & Domain Depth',
      icon: Zap,
      desc: 'Verified certifications (AWS, Google, CFA), domain problem-solving capabilities.',
      options: [
        { val: 2, label: 'Beginner / Theoretical understanding (0-3 pts)' },
        { val: 6, label: 'Intermediate with practical coursework (4-7 pts)' },
        { val: 10, label: 'Advanced mastery, industry certified, production ready (8-10 pts)' },
      ]
    },
  ];

  const handleSetDimensionScore = (dim: keyof ScoreDimensions, val: number) => {
    setScores(prev => ({ ...prev, [dim]: val }));
  };

  const handleReset = () => {
    setScores({
      academicScore: 5,
      cvScore: 5,
      digitalFootprintScore: 5,
      practicalProjectScore: 5,
      leadershipScore: 5,
      sopScore: 5,
      technicalSkillScore: 5,
    });
  };

  return (
    <div id="public-diagnostic-view" className="max-w-5xl mx-auto space-y-10 pb-16">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold border border-sky-200">
          <Award className="w-3.5 h-3.5 text-sky-600" />
          <span>70-POINT READINESS DIAGNOSTIC (STUDENT SELF-ASSESSMENT)</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Evaluate Your Readiness for Global Opportunities
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl mx-auto">
          Adjust the 7 dimensions below to calculate your current score. Discover what global selection committees look for and identify high-leverage areas for immediate improvement.
        </p>
      </div>

      {/* Real-time Dynamic Score Card */}
      <div className="sticky top-20 z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 p-5 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex flex-col items-center justify-center shadow-md">
              <span className="text-2xl font-black">{totalScore}</span>
              <span className="text-[10px] text-slate-400 font-semibold -mt-1">/ 70 pts</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${tierInfo.badgeColor}`}>
                Tier {tierInfo.code}: {tierInfo.name}
              </span>
              <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                ({tierInfo.minScore} - {tierInfo.maxScore} pts)
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1 max-w-md">
              {tierInfo.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <button
            onClick={handleReset}
            className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-medium"
            title="Reset to baseline"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={() => onApplyWithScore(scores, totalScore, currentTier)}
            className="flex-1 md:flex-none px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-600/20 active:scale-98 transition-all flex items-center justify-center gap-1.5"
          >
            <span>Apply to Hub with this Score</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 7 Diagnostic Criteria Controls */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Scoring Dimensions (0 to 10 points each)</h2>
          <span className="text-xs text-slate-500 font-medium">Select closest description or slide score</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {diagnosticRubric.map((item) => {
            const Icon = item.icon;
            const currentVal = scores[item.key];
            return (
              <div
                key={item.key}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs hover:border-slate-300 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-100">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{item.name}</h3>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <span className="text-xs font-bold text-slate-700">Score:</span>
                    <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 font-black text-sm flex items-center justify-center">
                      {currentVal}
                    </span>
                  </div>
                </div>

                {/* Range Slider */}
                <div className="space-y-1">
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={currentVal}
                    onChange={(e) => handleSetDimensionScore(item.key, parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-medium px-1">
                    <span>0 (Unprepared)</span>
                    <span>5 (Average)</span>
                    <span>10 (Elite Benchmark)</span>
                  </div>
                </div>

                {/* Quick Selection Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  {item.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => handleSetDimensionScore(item.key, opt.val)}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                        currentVal === opt.val
                          ? 'border-sky-500 bg-sky-50/70 text-sky-900 font-semibold shadow-xs'
                          : 'border-slate-200 bg-slate-50/60 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] leading-tight">{opt.label}</span>
                        {currentVal === opt.val && <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 ml-1" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Recommendation Card */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 sm:p-8 space-y-4 shadow-xl border border-slate-800">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold text-white">Your Diagnostic Recommendation</h3>
        </div>

        {totalScore < 36 ? (
          <div className="space-y-3">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Your profile is currently at <strong>Tier {currentTier} ({totalScore}/70 pts)</strong>. At this tier, standard automated ATS filters and international scholarship committees will likely screen out your application before human review.
            </p>
            <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs">
              💡 <strong>Fastest Way to Boost Score:</strong> Upgrading your CV to the Harvard 1-page standard adds +5 pts, and crafting an aligned Statement of Purpose adds +5 pts, immediately moving you into <strong>Tier 3 (Application-Ready)</strong>.
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onNavigateToServices}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-md shadow-emerald-500/20"
              >
                Book ₦12,000 CV Optimization
              </button>
              <button
                onClick={() => onApplyWithScore(scores, totalScore, currentTier)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-all"
              >
                Submit Intake with My Score
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Congratulations! Your score of <strong>{totalScore}/70 pts places you in Tier {currentTier} ({tierInfo.name})</strong>. You have demonstrated the academic, portfolio, and articulation benchmarks needed to compete for fully funded international opportunities.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onApplyWithScore(scores, totalScore, currentTier)}
                className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs transition-all shadow-md shadow-sky-500/20"
              >
                Apply to Hub for Direct Partner Routing
              </button>
              <button
                onClick={onNavigateToServices}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-all"
              >
                Explore Mock Interview Coaching
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
