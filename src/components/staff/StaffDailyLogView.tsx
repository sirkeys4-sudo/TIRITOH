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
  Coffee,
  Filter,
  BarChart3,
  CalendarDays,
  Target,
  UserCheck
} from 'lucide-react';

interface StaffDailyLogViewProps {
  currentStaff: StaffUser | null;
  checkInLogs: StaffCheckInLog[];
  onAddCheckIn: (log: Omit<StaffCheckInLog, 'id' | 'createdAt'>) => void;
  onOpenCopilot: (prompt?: string) => void;
}

export const StaffDailyLogView: React.FC<StaffDailyLogViewProps> = ({
  currentStaff,
  checkInLogs,
  onAddCheckIn,
  onOpenCopilot
}) => {
  const [task1, setTask1] = useState('');
  const [task2, setTask2] = useState('');
  const [task3, setTask3] = useState('');
  const [roadblocks, setRoadblocks] = useState('');
  const [energyLevel, setEnergyLevel] = useState<'High' | 'Steady' | 'Blocked'>('High');
  const [candidatesCount, setCandidatesCount] = useState<number>(6);
  const [selectedStaffFilter, setSelectedStaffFilter] = useState<string>('all');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!task1.trim()) return;

    onAddCheckIn({
      staffId: currentStaff?.id || 'staff-admin',
      staffName: currentStaff?.name || 'Staff Officer',
      staffRole: currentStaff?.role || 'Admissions Coach',
      date: new Date().toISOString().split('T')[0],
      tasks: [
        task1 || 'Audit and triage new candidate intake evaluations',
        task2 || 'Conduct 1-on-1 CV ATS overhaul session',
        task3 || 'Follow up with partner submission dossiers'
      ],
      roadblocks: roadblocks || 'None. On track for scheduled milestone deliverables.',
      energyLevel,
      candidatesAssistedCount: Number(candidatesCount) || 0
    });

    setTask1('');
    setTask2('');
    setTask3('');
    setRoadblocks('');
    setSubmittedSuccess(true);
    setTimeout(() => setSubmittedSuccess(false), 4000);
  };

  // Metrics
  const totalAssisted = checkInLogs.reduce((acc, l) => acc + (l.candidatesAssistedCount || 0), 0);
  const highEnergyCount = checkInLogs.filter(l => l.energyLevel === 'High').length;
  const uniqueStaff = Array.from(new Set(checkInLogs.map(l => l.staffName)));

  const filteredLogs = selectedStaffFilter === 'all'
    ? checkInLogs
    : checkInLogs.filter(l => l.staffName === selectedStaffFilter);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-indigo-500/20 via-sky-500/10 to-transparent pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-black uppercase tracking-wider">
                STAFF OPERATIONS & STANDUP LOGS
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Staff Daily Standup & Productivity Log
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Track daily 3-deliverable priorities, operational roadblocks, and candidate assistance velocity across all TOH Admissions & Transformation officers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenCopilot('Summarize team productivity logs, active roadblocks, and candidate throughput this week.')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 font-bold text-xs flex items-center gap-2 transition-all shadow-md active:scale-98"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>AI Operations Summary</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Total Standups Logged</span>
            <ClipboardCheck className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{checkInLogs.length}</div>
          <div className="text-[11px] text-indigo-600 font-bold">Historical archive active</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Candidates Assisted</span>
            <Users className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-black text-sky-900">{totalAssisted}</div>
          <div className="text-[11px] text-sky-600 font-bold">Across all logged standups</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Team Energy State</span>
            <Zap className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-700">
            {Math.round((highEnergyCount / Math.max(1, checkInLogs.length)) * 100)}% High
          </div>
          <div className="text-[11px] text-emerald-600 font-bold">
            {highEnergyCount} of {checkInLogs.length} entries optimal
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Active Staff Officers</span>
            <UserCheck className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-purple-900">{uniqueStaff.length}</div>
          <div className="text-[11px] text-purple-600 font-bold">Contributing to daily logs</div>
        </div>
      </div>

      {/* Main Grid: Entry Form + Historical Log Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Standup Recording Form */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Record Today&apos;s Standup</h3>
                <p className="text-xs text-slate-500">Log your top 3 daily commitments</p>
              </div>
            </div>
          </div>

          {submittedSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800 animate-in fade-in duration-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <strong>Standup Logged!</strong> Your daily deliverables have been added to the internal productivity registry.
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Attribution */}
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Officer Profile</span>
                <strong className="text-slate-900">{currentStaff?.name || 'Adepegba Oyindamola'}</strong>
                <span className="text-slate-500 block text-[11px]">{currentStaff?.role || 'Executive Director'}</span>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-slate-200 font-mono text-[11px] text-slate-700 font-bold">
                {currentStaff?.department || 'Candidate Prep'}
              </span>
            </div>

            {/* Top 3 Deliverables */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                <span>Top 3 Daily Priority Deliverables *</span>
              </label>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">1</span>
                  <input
                    type="text"
                    required
                    value={task1}
                    onChange={(e) => setTask1(e.target.value)}
                    placeholder="Deliverable 1 (e.g. Audit 5 Tier 5 candidate packets for Oxford)"
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center shrink-0">2</span>
                  <input
                    type="text"
                    value={task2}
                    onChange={(e) => setTask2(e.target.value)}
                    placeholder="Deliverable 2 (e.g. Host 1-on-1 CV ATS overhaul session)"
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-700 text-white text-xs font-bold flex items-center justify-center shrink-0">3</span>
                  <input
                    type="text"
                    value={task3}
                    onChange={(e) => setTask3(e.target.value)}
                    placeholder="Deliverable 3 (e.g. Triage UNILAG partner applicant leads)"
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Roadblocks */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                <span>Roadblocks or Inter-Department Dependencies</span>
              </label>
              <textarea
                rows={2}
                value={roadblocks}
                onChange={(e) => setRoadblocks(e.target.value)}
                placeholder="e.g. Awaiting updated CV PDF from 2 candidates; partner portal sync confirmed."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            {/* Candidate Count & Energy */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-sky-600" />
                  <span>Candidates Target</span>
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

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  <Coffee className="w-3.5 h-3.5 text-amber-600" />
                  <span>Energy State</span>
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {(['High', 'Steady', 'Blocked'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setEnergyLevel(lvl)}
                      className={`py-1.5 px-1 rounded-xl text-[10px] font-bold border transition-all text-center ${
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

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all active:scale-98"
            >
              <Send className="w-3.5 h-3.5 text-indigo-400" />
              <span>Log Standup to Registry</span>
            </button>
          </form>
        </div>

        {/* Right Column: Historical Logs & Feed */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Filter Bar */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-bold text-slate-900">
                Staff Productivity Archive ({filteredLogs.length})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Filter Officer:</span>
              <select
                value={selectedStaffFilter}
                onChange={(e) => setSelectedStaffFilter(e.target.value)}
                className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">All Staff Members</option>
                {uniqueStaff.map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Standup Log Cards */}
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <div key={log.id} className="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs space-y-3 hover:border-indigo-300 transition-colors">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                      {log.staffName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <strong className="text-xs font-bold text-slate-900 block">{log.staffName}</strong>
                      <span className="text-[10px] text-slate-500">{log.staffRole}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      log.energyLevel === 'High' ? 'bg-emerald-100 text-emerald-800' :
                      log.energyLevel === 'Steady' ? 'bg-sky-100 text-sky-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {log.energyLevel} Energy
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      {log.date}
                    </span>
                  </div>
                </div>

                {/* Deliverables List */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Committed Deliverables:
                  </span>
                  <div className="space-y-1">
                    {log.tasks.map((task, idx) => (
                      <div key={idx} className="text-xs text-slate-800 flex items-start gap-2">
                        <span className="w-4 h-4 rounded-full bg-indigo-50 text-indigo-700 font-bold font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-snug">{task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Roadblocks */}
                {log.roadblocks && log.roadblocks !== 'None' && (
                  <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900">
                    <strong className="font-bold">Roadblock:</strong> {log.roadblocks}
                  </div>
                )}

                {/* Footer Meta */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-50">
                  <span className="flex items-center gap-1 font-semibold text-slate-600">
                    <Users className="w-3.5 h-3.5 text-sky-500" />
                    <span>{log.candidatesAssistedCount} candidates assisted</span>
                  </span>
                  <span className="font-mono text-[10px]">Logged at {log.createdAt}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
};
