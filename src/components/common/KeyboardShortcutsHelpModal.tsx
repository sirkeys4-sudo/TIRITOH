import React from 'react';
import { Keyboard, Command, Sparkles, X, Check } from 'lucide-react';

interface KeyboardShortcutsHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsHelpModal: React.FC<KeyboardShortcutsHelpModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'N', description: 'Launch New Intake Form / Candidate Registration', category: 'Fast Actions' },
    { key: 'S', description: 'Focus Search & Jump directly to Student CRM', category: 'Navigation' },
    { key: 'H', description: 'Open Keyboard Shortcuts Help Guide', category: 'Assistance' },
    { key: 'C', description: 'Open Strategic Ops AI Copilot', category: 'AI Tools' },
    { key: 'D', description: 'Open Staff Daily Operational Standup Modal', category: 'Staff Ops' },
    { key: '1', description: 'Navigate to Overview Dashboard', category: 'System Routing' },
    { key: '2', description: 'Navigate to 70-Point Readiness Scoring Engine', category: 'System Routing' },
    { key: '3', description: 'Navigate to Internal Preparation Tracks', category: 'System Routing' },
    { key: '4', description: 'Navigate to Student CRM & Lifecycle Hub', category: 'System Routing' },
    { key: '5', description: 'Navigate to Partner Submission Packets', category: 'System Routing' },
    { key: '6', description: 'Navigate to Success Proof Engine', category: 'System Routing' },
    { key: '7', description: 'Navigate to Full Staff Daily Standup Log', category: 'System Routing' },
    { key: 'Esc', description: 'Close any active modal or drawer', category: 'Control' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200 select-text">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 relative overflow-hidden shrink-0">
          <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-sky-500/20 to-transparent pointer-events-none"></div>

          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300">
                <Keyboard className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-sky-500/30 text-sky-200 text-[10px] font-black uppercase">
                    POWER USER WORKFLOW
                  </span>
                  <span className="text-xs text-slate-400 font-mono">GLOBAL HOTKEYS</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-0.5">Internal Workspace Shortcuts</h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm font-bold"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4 bg-slate-50/50">
          <p className="text-xs text-slate-600 leading-relaxed">
            Press any of the single-key shortcuts below anywhere in the internal workspace when not typing in text fields to navigate at lightning speed.
          </p>

          <div className="space-y-2">
            {shortcuts.map((sc, i) => (
              <div
                key={i}
                className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-xs hover:border-sky-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <kbd className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-black shadow-xs border border-slate-800 min-w-[2rem] text-center">
                    {sc.key}
                  </kbd>
                  <span className="text-xs font-semibold text-slate-800">{sc.description}</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-bold">
                  {sc.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-600 font-mono text-[10px]">Esc</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-600 font-mono text-[10px]">H</kbd> to toggle this dialog anytime
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all"
          >
            Got It
          </button>
        </div>

      </div>
    </div>
  );
};
