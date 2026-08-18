import React, { useState } from 'react';
import { StaffUser } from '../../types/toh';
import { StaffCheckInLog } from '../../data/staffCheckIns';
import { 
  ClipboardCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Flame, 
  Clock, 
  Users, 
  Calendar, 
  Plus, 
  History,
  Send,
  CheckCircle,
  Zap,
  Coffee
} from 'lucide-react';

interface StaffDailyCheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStaff: StaffUser | null;
  checkInLogs: StaffCheckInLog[];
  onSubmitCheckIn: (log: Omit<StaffCheckInLog, 'id' | 'createdAt'>) => void;
}

export const StaffDailyCheckInModal: React.FC<StaffDailyCheckInModalProps> = ({
  isOpen,
  onClose,
  currentStaff,
  checkInLogs,
  onSubmitCheckIn
}) => {
  const [task1, setTask1] = useState('');
  const [task2, setTask2] = useState('');
  const [task3, setTask3] = useState('');
  const [roadblocks, setRoadblocks] = useState('');
  const [energyLevel, setEnergyLevel] = useState<'High' | 'Steady' | 'Blocked'>('High');
  const [candidatesCount, setCandidatesCount] = useState<number>(5);
  const [submittedToday, setSubmittedToday] = useState(false);
  const [activeTab, setActiveTab] = useState<'record' | 'history'>('record');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!task1.trim()) return;

    onSubmitCheckIn({
      staffId: currentStaff?.id || 'staff-admin',
      staffName: currentStaff?.name || 'Staff Officer',
      staffRole: currentStaff?.role || 'Admissions Coach',
      date: new Date().toISOString().split('T')[0],
      tasks: [
        task1 || 'Review student intake evaluations',
        task2 || 'Audit readiness diagnostic reports',
        task3 || 'Follow up with enrolled preparation track candidates'
      ],
      roadblocks: roadblocks || 'None. On track for scheduled milestone deliverables.',
      energyLevel,
      candidatesAssistedCount: Number(candidatesCount) || 0
    });

    setSubmittedToday(true);
    setTimeout(() => {
      setSubmittedToday(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200 select-text">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header Banner */}
        <div className="bg-slate-900 text-white p-6 relative overflow-hidden shrink-0">
          <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-sky-500/20 to-transparent pointer-events-none"></div>

          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 text-[10px] font-black uppercase">
                    STAFF PRODUCTIVITY
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {new Date().toISOString().split('T')[0]}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mt-0.5">Staff Daily Operational Check-In</h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm font-bold"
            >
              ✕
            </button>
          </div>

          {/* Subheader Switcher */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-800">
            <button
              onClick={() => setActiveTab('record')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'record' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Record Today&apos;s Standup</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'history' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>Team Productivity Logs ({checkInLogs.length})</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'record' ? (
            submittedToday ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-slate-900">Standup Logged Successfully!</h4>
                <p className="text-xs text-slate-500">
                  Your daily top 3 tasks and energy level have been synchronized to the internal Productivity Logs table.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Staff Attribution Info */}
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Logging as</span>
                    <strong className="text-slate-900">{currentStaff?.name || 'Adepegba Oyindamola'}</strong> ({currentStaff?.role || 'Executive Director'})
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-200/80 font-mono text-[11px] text-slate-700 font-bold">
                    {currentStaff?.department || 'Candidate Preparation'}
                  </span>
                </div>

                {/* Top 3 Priority Tasks */}
                <div className="space-y-2.5">
                  <label className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    <span>Top 3 Priority Operational Deliverables Today *</span>
                  </label>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">1</span>
                      <input
                        type="text"
                        required
                        value={task1}
                        onChange={(e) => setTask1(e.target.value)}
                        placeholder="e.g., Review 5 Tier 5 candidate dossiers for Oxford scholarship deadline"
                        className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center shrink-0">2</span>
                      <input
                        type="text"
                        value={task2}
                        onChange={(e) => setTask2(e.target.value)}
                        placeholder="e.g., Lead 1-on-1 CV ATS overhaul session for ₦12,000 package students"
                        className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-700 text-white text-xs font-bold flex items-center justify-center shrink-0">3</span>
                      <input
                        type="text"
                        value={task3}
                        onChange={(e) => setTask3(e.target.value)}
                        placeholder="e.g., Audit and triage new candidate intake forms from UNILAG faculty"
                        className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Roadblocks & Challenges */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                    <span>Any Operational Roadblocks or Dependencies?</span>
                  </label>
                  <textarea
                    rows={2}
                    value={roadblocks}
                    onChange={(e) => setRoadblocks(e.target.value)}
                    placeholder="e.g., Awaiting verified transcripts from 2 candidates; partner portal API token refreshed."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-sky-500 resize-none"
                  />
                </div>

                {/* Velocity & Energy Settings */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-sky-600" />
                      <span>Estimated Candidates Targeted Today</span>
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={candidatesCount}
                      onChange={(e) => setCandidatesCount(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <Coffee className="w-3.5 h-3.5 text-amber-600" />
                      <span>Energy / Sprint State</span>
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['High', 'Steady', 'Blocked'] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setEnergyLevel(lvl)}
                          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                            energyLevel === lvl
                              ? lvl === 'High' ? 'bg-emerald-500 text-white border-emerald-600 shadow-xs'
                                : lvl === 'Steady' ? 'bg-sky-500 text-white border-sky-600 shadow-xs'
                                : 'bg-rose-500 text-white border-rose-600 shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Submit */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md flex items-center gap-2 transition-all active:scale-98"
                  >
                    <Send className="w-3.5 h-3.5 text-sky-400" />
                    <span>Submit Daily Standup</span>
                  </button>
                </div>

              </form>
            )
          ) : (
            /* Historical Logs Table */
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                  Staff Productivity & Standup Logs
                </h4>
                <span className="text-xs font-mono text-slate-400 font-bold">
                  {checkInLogs.length} Records
                </span>
              </div>

              <div className="space-y-3">
                {checkInLogs.map((log) => (
                  <div key={log.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <strong className="text-xs font-bold text-slate-900">{log.staffName}</strong>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold">
                          {log.staffRole}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          log.energyLevel === 'High' ? 'bg-emerald-100 text-emerald-800' :
                          log.energyLevel === 'Steady' ? 'bg-sky-100 text-sky-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {log.energyLevel} Energy
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{log.date}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Top 3 Deliverables:</span>
                      <ul className="text-xs text-slate-700 space-y-1">
                        {log.tasks.map((task, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-sky-500 font-bold font-mono">#{i + 1}</span>
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {log.roadblocks && log.roadblocks !== 'None' && (
                      <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                        <strong>Roadblock:</strong> {log.roadblocks}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
