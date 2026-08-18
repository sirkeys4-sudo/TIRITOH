import React, { useState } from 'react';
import { 
  StudentRecord, 
  PartnerOpportunity, 
  CandidateSubmissionPacket, 
  ReadinessTierCode,
  READINESS_TIERS 
} from '../../types/toh';
import { 
  Send, 
  Sparkles, 
  Building2, 
  FileText, 
  CheckCircle2, 
  Award, 
  ExternalLink, 
  Download, 
  Printer, 
  ChevronRight, 
  Clock, 
  ShieldCheck, 
  Loader2,
  Share2,
  Plus
} from 'lucide-react';

interface PartnerSubmissionViewProps {
  students: StudentRecord[];
  partners: PartnerOpportunity[];
  packets: CandidateSubmissionPacket[];
  onCreatePacket: (newPacket: CandidateSubmissionPacket) => void;
  onUpdatePacketStatus: (packetId: string, status: any, feedback?: string) => void;
  onOpenCopilot: (prompt?: string) => void;
}

export const PartnerSubmissionView: React.FC<PartnerSubmissionViewProps> = ({
  students,
  partners,
  packets,
  onCreatePacket,
  onUpdatePacketStatus,
  onOpenCopilot,
}) => {
  const [activeTab, setActiveTab] = useState<'packets' | 'partners' | 'builder'>('packets');
  const [selectedPacket, setSelectedPacket] = useState<CandidateSubmissionPacket | null>(packets[0] || null);

  // Packet Builder State
  const [builderStudentId, setBuilderStudentId] = useState<string>(students[0]?.id || '');
  const [builderOpportunityId, setBuilderOpportunityId] = useState<string>(partners[0]?.id || '');
  const [isGenerating, setIsGenerating] = useState(false);

  // Generated draft fields
  const [draftProfileSummary, setDraftProfileSummary] = useState('');
  const [draftFitReasoning, setDraftFitReasoning] = useState('');
  const [draftSop, setDraftSop] = useState('');
  const [draftSkills, setDraftSkills] = useState<string[]>([]);
  const [draftNotes, setDraftNotes] = useState('');

  const selectedStudentForBuilder = students.find(s => s.id === builderStudentId) || students[0];
  const selectedOpportunityForBuilder = partners.find(p => p.id === builderOpportunityId) || partners[0];

  const handleGeneratePacketWithAi = async () => {
    if (!selectedStudentForBuilder || !selectedOpportunityForBuilder) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-packet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student: selectedStudentForBuilder,
          opportunity: selectedOpportunityForBuilder
        })
      });
      const data = await res.json();
      setDraftProfileSummary(data.profileSummary || '');
      setDraftFitReasoning(data.opportunityFitReasoning || '');
      setDraftSop(data.sopText || '');
      setDraftSkills(data.relevantSkills || selectedStudentForBuilder.keySkills || []);
      setDraftNotes(data.scoreBreakdownNotes || `Verified Tier ${selectedStudentForBuilder.tier} by TIRI Opportunity Hub.`);
    } catch (e) {
      console.error('Failed to generate partner packet', e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFinalizeAndSendPacket = () => {
    const newPacket: CandidateSubmissionPacket = {
      id: `PKT-2026-${Math.floor(100 + Math.random() * 900)}`,
      studentId: selectedStudentForBuilder.id,
      studentName: selectedStudentForBuilder.fullName,
      opportunityId: selectedOpportunityForBuilder.id,
      opportunityName: selectedOpportunityForBuilder.roleOrProgram,
      partnerName: selectedOpportunityForBuilder.partnerName,
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'Sent to Partner',
      profileSummary: draftProfileSummary || `${selectedStudentForBuilder.fullName} is an elite Tier ${selectedStudentForBuilder.tier} candidate.`,
      readinessTier: selectedStudentForBuilder.tier,
      readinessScore: selectedStudentForBuilder.totalScore,
      scoreBreakdownNotes: draftNotes || 'Evaluated across 7 dimensions by TIRI.',
      relevantSkills: draftSkills.length > 0 ? draftSkills : selectedStudentForBuilder.keySkills,
      opportunityFitReasoning: draftFitReasoning || 'Direct alignment with academic and career prerequisites.',
      cvDossierUrl: selectedStudentForBuilder.cvUrl || 'https://storage.toh.tiri.io/cvs/verified.pdf',
      sopText: draftSop || selectedStudentForBuilder.sopExcerpt || 'Statement of purpose text...',
      partnerFeedback: 'Submitted via TIRI Zero-Chaos Partner Gateway. Review in progress.'
    };

    onCreatePacket(newPacket);
    setSelectedPacket(newPacket);
    setActiveTab('packets');
  };

  return (
    <div id="toh-partner-view" className="flex-1 overflow-y-auto bg-slate-50 p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* System Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-sky-500 text-[10px] font-extrabold tracking-wider uppercase text-white">
                  SYSTEM 05
                </span>
                <span className="text-xs font-semibold text-slate-400">The Matching & Leverage Engine</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Partner Submission Workflow
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                <strong className="text-sky-400">Never send chaotic submissions.</strong> Every candidate submitted to a partner arrives as a structured, professional packet. When partners consistently receive better-prepared candidates, they begin depending on TIRI&apos;s filtering quality.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setActiveTab('builder')}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-md shadow-sky-500/20 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Generate Submission Packet</span>
              </button>
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('packets')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'packets'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            Active Packets ({packets.length})
          </button>
          <button
            onClick={() => setActiveTab('partners')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'partners'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            Partner Opportunities ({partners.length})
          </button>
          <button
            onClick={() => setActiveTab('builder')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'builder'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            Packet Studio / AI Generator
          </button>
        </div>

        {/* TAB 1: ACTIVE PACKETS & DOSSIER VIEWER */}
        {activeTab === 'packets' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Packet List */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                Structured Candidate Packets
              </h3>

              {packets.map(packet => {
                const isSelected = selectedPacket?.id === packet.id;
                return (
                  <div
                    key={packet.id}
                    onClick={() => setSelectedPacket(packet)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                      isSelected
                        ? 'bg-white border-sky-500 shadow-md ring-2 ring-sky-500/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-slate-500">{packet.id}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-sky-100 text-sky-800">
                        {packet.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{packet.studentName}</h4>
                      <p className="text-[11px] text-slate-500 truncate">{packet.partnerName}</p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] pt-2 border-t border-slate-100 text-slate-400">
                      <span className="font-semibold text-slate-700">Tier {packet.readinessTier} ({packet.readinessScore}/70)</span>
                      <span>{packet.submissionDate}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Structured Dossier Viewer */}
            <div className="lg:col-span-2">
              {selectedPacket ? (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
                  
                  {/* Packet Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
                          TIRI OFFICIAL SUBMISSION DOSSIER
                        </span>
                        <span className="text-xs text-slate-400 font-mono">{selectedPacket.id}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{selectedPacket.studentName}</h3>
                      <p className="text-xs text-sky-600 font-medium">{selectedPacket.opportunityName} • {selectedPacket.partnerName}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => window.print()}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1"
                        title="Print / Export Dossier"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Section 1: Candidate Profile Summary */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-sky-600" />
                      <span>1. Candidate Profile Summary</span>
                    </h4>
                    <p className="text-xs text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200 leading-relaxed">
                      {selectedPacket.profileSummary}
                    </p>
                  </div>

                  {/* Section 2: Readiness Tier & Diagnostics */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-indigo-600" />
                      <span>2. Readiness Tier & Diagnostic Certification</span>
                    </h4>
                    <div className="p-3.5 rounded-xl bg-indigo-50/50 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold text-indigo-950">
                          Certified Tier {selectedPacket.readinessTier} ({selectedPacket.readinessScore} / 70 Points)
                        </div>
                        <p className="text-[11px] text-indigo-700 mt-0.5">{selectedPacket.scoreBreakdownNotes}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-indigo-600 text-white font-mono text-xs font-black shrink-0">
                        {READINESS_TIERS[selectedPacket.readinessTier]?.name || 'Qualified'}
                      </span>
                    </div>
                  </div>

                  {/* Section 3: Opportunity Fit Reasoning */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>3. Opportunity Fit & Selection Rationale</span>
                    </h4>
                    <p className="text-xs text-slate-700 bg-emerald-50/40 p-3.5 rounded-xl border border-emerald-200 leading-relaxed">
                      {selectedPacket.opportunityFitReasoning}
                    </p>
                  </div>

                  {/* Section 4: Validated Skills Matrix */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">4. Validated Skill Competencies</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPacket.relevantSkills.map((sk, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Section 5: Statement of Purpose Excerpt */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-slate-700" />
                      <span>5. Statement of Purpose (TIRI 5-Pillar Structure)</span>
                    </h4>
                    <div className="bg-slate-900 text-slate-200 p-4 rounded-xl text-xs font-sans whitespace-pre-line leading-relaxed">
                      {selectedPacket.sopText}
                    </div>
                  </div>

                  {/* Partner Feedback & Status Tracker */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">Partner Review Feedback:</span>
                      <span className="text-sky-600 font-semibold">{selectedPacket.status}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 italic">&ldquo;{selectedPacket.partnerFeedback || 'Awaiting formal partner panel feedback.'}&rdquo;</p>
                  </div>

                </div>
              ) : (
                <div className="p-8 text-center text-xs text-slate-400 bg-white rounded-2xl border border-slate-200">
                  Select a candidate packet to preview structured dossier.
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: PARTNER DIRECTORY */}
        {activeTab === 'partners' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partners.map(partner => (
              <div key={partner.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-800 text-[10px] font-bold">
                      {partner.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-900">
                      Min Tier {partner.minTierRequired}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">{partner.partnerName}</h3>
                  <p className="text-xs font-semibold text-sky-600">{partner.roleOrProgram}</p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{partner.description}</p>

                  <div className="pt-2 border-t border-slate-100 space-y-1">
                    <div className="text-[10px] font-bold uppercase text-slate-400">Prerequisites:</div>
                    <ul className="text-[11px] text-slate-600 space-y-0.5 list-disc list-inside">
                      {partner.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Deadline: {partner.deadline}</span>
                  <button
                    onClick={() => {
                      setBuilderOpportunityId(partner.id);
                      setActiveTab('builder');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                  >
                    Match Candidate
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: PACKET STUDIO / AI GENERATOR */}
        {activeTab === 'builder' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
            <div className="pb-3 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">Candidate Packet Generator</h3>
              <p className="text-xs text-slate-500">
                Generate a structured submission dossier combining student credentials, 70-point readiness scores, and AI-crafted opportunity fit analysis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">1. Select Student Candidate</label>
                <select
                  value={builderStudentId}
                  onChange={(e) => setBuilderStudentId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-white"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.tier} • {s.totalScore}/70 • {s.courseDepartment})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">2. Select Partner Opportunity</label>
                <select
                  value={builderOpportunityId}
                  onChange={(e) => setBuilderOpportunityId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-white"
                >
                  {partners.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.partnerName} — {p.roleOrProgram} (Min {p.minTierRequired})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* AI Generation Trigger */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900 text-white">
              <div>
                <div className="text-xs font-bold flex items-center gap-1.5 text-sky-400">
                  <Sparkles className="w-4 h-4" />
                  <span>AI Dossier Synthesis Engine</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Drafts executive summary, Statement of Purpose, and strategic fit reasoning.
                </p>
              </div>

              <button
                onClick={handleGeneratePacketWithAi}
                disabled={isGenerating}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Synthesizing Dossier...</span>
                  </>
                ) : (
                  <span>Synthesize Packet</span>
                )}
              </button>
            </div>

            {/* Editable Draft Dossier Fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Profile Summary</label>
                <textarea
                  rows={2}
                  value={draftProfileSummary}
                  onChange={(e) => setDraftProfileSummary(e.target.value)}
                  placeholder="Executive 2-3 sentence overview..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Opportunity Fit Reasoning</label>
                <textarea
                  rows={2}
                  value={draftFitReasoning}
                  onChange={(e) => setDraftFitReasoning(e.target.value)}
                  placeholder="Strategic rationale why this candidate will excel in this exact program..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Statement of Purpose / Cover Narrative</label>
                <textarea
                  rows={4}
                  value={draftSop}
                  onChange={(e) => setDraftSop(e.target.value)}
                  placeholder="5-pillar statement of purpose text..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-900 font-mono"
                />
              </div>
            </div>

            {/* Final Action */}
            <div className="pt-3 border-t border-slate-200 flex justify-end">
              <button
                onClick={handleFinalizeAndSendPacket}
                className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Save & Dispatch to Partner Pipeline</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
