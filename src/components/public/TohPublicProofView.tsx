import React from 'react';
import { SuccessProofRecord } from '../../types/toh';
import { 
  Award, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  Globe2, 
  Quote, 
  ArrowRight, 
  Building2, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface TohPublicProofViewProps {
  proofs: SuccessProofRecord[];
  onNavigateToDiagnostic: () => void;
  onNavigateToIntake: () => void;
}

export const TohPublicProofView: React.FC<TohPublicProofViewProps> = ({
  proofs,
  onNavigateToDiagnostic,
  onNavigateToIntake,
}) => {
  return (
    <div id="public-proof-view" className="max-w-6xl mx-auto space-y-12 pb-16">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
          <Award className="w-3.5 h-3.5 text-emerald-600" />
          <span>VERIFIED PLACEMENTS & HALL OF FAME</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Real African Talent. Real Global Wins.
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
          See how Nigerian and African students transformed from unformatted CVs into fully funded scholarship winners and international tech fellows through the TIRI 70-Point readiness pipeline.
        </p>
      </div>

      {/* Aggregate Impact Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs text-center space-y-1">
          <span className="text-2xl sm:text-3xl font-black text-slate-900">₦850,000,000+</span>
          <p className="text-xs text-slate-500 font-medium">Cumulative Funding Won</p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs text-center space-y-1">
          <span className="text-2xl sm:text-3xl font-black text-sky-600">88.4%</span>
          <p className="text-xs text-slate-500 font-medium">Placement Rate for Tier 3+</p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs text-center space-y-1">
          <span className="text-2xl sm:text-3xl font-black text-emerald-600">+28.5 pts</span>
          <p className="text-xs text-slate-500 font-medium">Avg. Diagnostic Score Jump</p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs text-center space-y-1">
          <span className="text-2xl sm:text-3xl font-black text-indigo-600">42+</span>
          <p className="text-xs text-slate-500 font-medium">Global Offers in 2025/2026</p>
        </div>
      </div>

      {/* Featured Hall of Fame Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {proofs.map((proof) => (
          <div
            key={proof.id}
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-5 hover:shadow-lg transition-shadow relative overflow-hidden group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-lg">
                  {proof.studentName?.charAt(0) || 'S'}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{proof.studentName}</h3>
                  <p className="text-xs text-slate-500">{proof.opportunityWon} • {proof.organization}</p>
                </div>
              </div>

              {proof.awardValueOrComp && (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-black text-xs shrink-0">
                  {proof.awardValueOrComp}
                </span>
              )}
            </div>

            {/* Score Transformation Pill */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Score Elevation:</span>
              <div className="flex items-center gap-2 font-bold">
                <span className="text-slate-500 line-through">{proof.initialScore} pts ({proof.initialTier})</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-black text-sm">{proof.finalScore} pts ({proof.finalTier})</span>
              </div>
            </div>

            {/* Student Quote */}
            <div className="relative pl-6 text-xs text-slate-600 italic leading-relaxed">
              <Quote className="w-4 h-4 text-sky-400 absolute left-0 top-0" />
              "{proof.testimonial}"
            </div>

            {/* Verified Badge */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified {proof.proofType || 'Offer'} on File</span>
              </div>
              <span>{proof.verificationDate || 'Verified 2026'}</span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Bottom Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-sky-900 via-indigo-900 to-slate-900 text-white p-8 text-center space-y-4 shadow-xl">
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Ready to Write Your Own Global Success Story?
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Start with the free 70-Point diagnostic to identify your strengths, eliminate CV bottlenecks, and get matched with world-class opportunities.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            onClick={onNavigateToDiagnostic}
            className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-sky-500/30 transition-all active:scale-98"
          >
            Take 70-Point Diagnostic
          </button>
          <button
            onClick={onNavigateToIntake}
            className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm border border-slate-700"
          >
            Apply to Hub
          </button>
        </div>
      </div>
    </div>
  );
};
