import React, { useState } from 'react';
import { StudentRecord, EngagementHistoryItem } from '../../types/toh';
import { generateStudentEmailDraft, EmailDraft } from '../../utils/emailDrafts';
import { 
  Mail, 
  Copy, 
  Check, 
  Send, 
  Sparkles, 
  FileText, 
  UserCheck, 
  ExternalLink,
  ChevronDown
} from 'lucide-react';

interface StudentEmailDraftModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentRecord | null;
  historyLogs?: EngagementHistoryItem[];
  staffName?: string;
}

export const StudentEmailDraftModal: React.FC<StudentEmailDraftModalProps> = ({
  isOpen,
  onClose,
  student,
  historyLogs,
  staffName = 'Admissions Director'
}) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [selectedDraftIndex, setSelectedDraftIndex] = useState<number>(0);

  if (!isOpen || !student) return null;

  const drafts = generateStudentEmailDraft(student, historyLogs, staffName);
  const activeDraft = drafts[selectedDraftIndex] || drafts[0];

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const handleCopyFullEmail = () => {
    const fullText = `Subject: ${activeDraft.subject}\n\n${activeDraft.body}`;
    handleCopy(fullText, 999);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200 select-text">
      <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative overflow-hidden shrink-0">
          <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-sky-500/20 to-transparent pointer-events-none"></div>

          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-sky-500/30 text-sky-200 text-[10px] font-black uppercase">
                    EMAIL TEMPLATING ENGINE
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {student.id}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  Automated Outreach Draft for {student.fullName}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm font-bold"
            >
              ✕
            </button>
          </div>

          {/* Template Selector Pills */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-800 overflow-x-auto pb-1">
            {drafts.map((d, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedDraftIndex(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 ${
                  selectedDraftIndex === idx
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span className="truncate max-w-[200px]">{d.templateName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 bg-slate-50/50">
          
          {/* Candidate Snapshot Meta */}
          <div className="p-3.5 bg-white rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Candidate & Target</span>
              <strong className="text-slate-900">{student.fullName}</strong> ({student.email})
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-slate-100 font-mono text-[11px] font-bold text-slate-700">
                Score: {student.totalScore}/70 (Tier {student.tier})
              </span>
              <span className="px-2 py-0.5 rounded-full bg-sky-100 text-[11px] font-bold text-sky-800">
                {student.status}
              </span>
            </div>
          </div>

          {/* Subject Line */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700">Email Subject Line</label>
              <button
                onClick={() => handleCopy(activeDraft.subject, 100)}
                className="text-xs text-sky-600 hover:text-sky-800 font-bold flex items-center gap-1"
              >
                {copiedIndex === 100 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copiedIndex === 100 ? 'Copied' : 'Copy Subject'}</span>
              </button>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900">
              {activeDraft.subject}
            </div>
          </div>

          {/* Email Body */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700">Generated Email Body</label>
              <button
                onClick={() => handleCopy(activeDraft.body, 200)}
                className="text-xs text-sky-600 hover:text-sky-800 font-bold flex items-center gap-1"
              >
                {copiedIndex === 200 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copiedIndex === 200 ? 'Copied' : 'Copy Body'}</span>
              </button>
            </div>
            <textarea
              readOnly
              rows={12}
              value={activeDraft.body}
              className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-xs text-slate-800 font-sans leading-relaxed resize-none focus:outline-none focus:border-sky-500 select-all"
            />
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
          >
            Close
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyFullEmail}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all"
            >
              {copiedIndex === 999 ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied Subject & Body!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-sky-400" />
                  <span>Copy Entire Email Draft</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${student.email}?subject=${encodeURIComponent(activeDraft.subject)}&body=${encodeURIComponent(activeDraft.body)}`}
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-md shadow-sky-500/25 flex items-center gap-1.5 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Open in Email Client</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
