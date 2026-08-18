import React, { useState, useEffect } from 'react';
import { 
  StudentRecord, 
  PartnerOpportunity, 
  SuccessProofRecord, 
  TohNavigationTab,
  READINESS_TIERS 
} from '../../types/toh';
import { 
  Search, 
  X, 
  User, 
  Award, 
  Send, 
  CheckCircle2, 
  ChevronRight, 
  Layers, 
  ArrowRight 
} from 'lucide-react';

interface TohSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: StudentRecord[];
  partners: PartnerOpportunity[];
  proofs: SuccessProofRecord[];
  onNavigateToTab: (tab: TohNavigationTab) => void;
  onSelectStudent: (studentId: string) => void;
}

export const TohSearchModal: React.FC<TohSearchModalProps> = ({
  isOpen,
  onClose,
  students,
  partners,
  proofs,
  onNavigateToTab,
  onSelectStudent,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = (query || '').trim().toLowerCase();

  const filteredStudents = q ? students.filter(s =>
    (s.fullName || '').toLowerCase().includes(q) ||
    (s.id || '').toLowerCase().includes(q) ||
    (s.schoolName || '').toLowerCase().includes(q) ||
    (s.courseDepartment || '').toLowerCase().includes(q)
  ).slice(0, 4) : [];

  const filteredPartners = q ? partners.filter(p =>
    (p.partnerName || '').toLowerCase().includes(q) ||
    (p.roleOrProgram || '').toLowerCase().includes(q) ||
    (p.category || '').toLowerCase().includes(q)
  ).slice(0, 3) : [];

  const filteredProofs = q ? proofs.filter(pr =>
    (pr.studentName || '').toLowerCase().includes(q) ||
    (pr.opportunityWon || '').toLowerCase().includes(q) ||
    (pr.organization || '').toLowerCase().includes(q)
  ).slice(0, 3) : [];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-start justify-center pt-20 p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search students, readiness tiers, partner opportunities, or success records..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          
          {/* Quick Nav Systems */}
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">
              System Modules
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => { onNavigateToTab('intake'); onClose(); }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 text-left text-xs font-semibold text-slate-800"
              >
                01. Intake Form
              </button>
              <button
                onClick={() => { onNavigateToTab('scoring'); onClose(); }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 text-left text-xs font-semibold text-slate-800"
              >
                02. 70-Pt Scoring
              </button>
              <button
                onClick={() => { onNavigateToTab('opportunities-workspace'); onClose(); }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 text-left text-xs font-semibold text-slate-800"
              >
                Opportunities Hub
              </button>
              <button
                onClick={() => { onNavigateToTab('database-portal'); onClose(); }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 text-left text-xs font-semibold text-slate-800"
              >
                Database & Portal
              </button>
            </div>
          </div>

          {/* Student Matches */}
          {filteredStudents.length > 0 && (
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">
                Candidates ({filteredStudents.length})
              </div>
              <div className="space-y-1.5">
                {filteredStudents.map(student => (
                  <div
                    key={student.id}
                    onClick={() => {
                      onSelectStudent(student.id);
                      onNavigateToTab('crm');
                      onClose();
                    }}
                    className="p-2.5 rounded-xl hover:bg-slate-100 flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-xs">
                        {student.fullName.charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{student.fullName}</div>
                        <div className="text-[10px] text-slate-500">{student.schoolName} • {student.courseDepartment}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${READINESS_TIERS[student.tier].badgeColor}`}>
                        {student.tier} • {student.totalScore}/70
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Partner Matches */}
          {filteredPartners.length > 0 && (
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">
                Partner Opportunities
              </div>
              <div className="space-y-1.5">
                {filteredPartners.map(p => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onNavigateToTab('partner-packets');
                      onClose();
                    }}
                    className="p-2.5 rounded-xl hover:bg-slate-100 flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900">{p.partnerName}</div>
                      <div className="text-[10px] text-sky-600">{p.roleOrProgram}</div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold">
                      Min {p.minTierRequired}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
          <span>Search the entire TOH Student Advancement Infrastructure</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px]">
            ESC to close
          </kbd>
        </div>

      </div>
    </div>
  );
};
