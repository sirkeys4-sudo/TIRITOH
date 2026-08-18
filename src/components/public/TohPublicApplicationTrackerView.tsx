import React, { useState } from 'react';
import { StudentRecord, READINESS_TIERS } from '../../types/toh';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  Award, 
  Send, 
  User, 
  FileText, 
  PhoneCall, 
  Calendar, 
  Briefcase, 
  AlertCircle,
  HelpCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface TohPublicApplicationTrackerViewProps {
  students: StudentRecord[];
  onNavigateToDiagnostic: () => void;
  onNavigateToServices: () => void;
}

export const TohPublicApplicationTrackerView: React.FC<TohPublicApplicationTrackerViewProps> = ({
  students,
  onNavigateToDiagnostic,
  onNavigateToServices,
}) => {
  const [searchQuery, setSearchQuery] = useState('STU-2026-001');
  const [searchedRecord, setSearchedRecord] = useState<StudentRecord | null>(students[0] || null);
  const [hasSearched, setHasSearched] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim().toLowerCase();
    const found = students.find(
      s => 
        (s.id || '').toLowerCase() === query ||
        (s.fullName || '').toLowerCase().includes(query) ||
        (s.email || '').toLowerCase().includes(query)
    );

    setSearchedRecord(found || null);
    setHasSearched(true);
  };

  const stagesList = [
    'Intake Submitted',
    'Diagnostic Scored',
    'Needs Preparation',
    'In Preparation',
    'Application-Ready',
    'Packet Built',
    'Submitted to Partner',
    'Placement Confirmed'
  ];

  const getStageStep = (currentStatus: string) => {
    const idx = stagesList.indexOf(currentStatus);
    return idx === -1 ? 1 : idx + 1;
  };

  return (
    <div id="public-tracker-view" className="max-w-4xl mx-auto space-y-10 pb-16">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold border border-sky-200">
          <Search className="w-3.5 h-3.5 text-sky-600" />
          <span>REAL-TIME APPLICATION TRACKER</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Track Your TOH Submission Status
        </h1>
        <p className="text-sm text-slate-600 max-w-xl mx-auto">
          Enter your Student Registration ID (e.g. <span className="font-mono font-bold text-sky-700">STU-2026-001</span>), full name, or email to check your 70-point score, preparation status, and partner submissions.
        </p>
      </div>

      {/* Search Input Box */}
      <form onSubmit={handleSearch} className="max-w-xl mx-auto">
        <div className="relative flex items-center shadow-lg rounded-2xl bg-white border border-slate-300 p-1.5 focus-within:ring-2 focus-within:ring-sky-500">
          <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Enter Student ID (e.g. STU-2026-001) or Email..."
            className="w-full px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors shrink-0 shadow-sm shadow-sky-600/20"
          >
            Track Status
          </button>
        </div>

        {/* Quick sample chips */}
        <div className="flex items-center justify-center gap-2 pt-3 text-[11px] text-slate-500">
          <span>Sample Student IDs:</span>
          {students.slice(0, 3).map(s => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setSearchQuery(s.id);
                setSearchedRecord(s);
                setHasSearched(true);
              }}
              className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono font-bold transition-colors"
            >
              {s.id} ({s.fullName.split(' ')[0]})
            </button>
          ))}
        </div>
      </form>

      {/* Result Display */}
      {hasSearched && (
        <>
          {searchedRecord ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-8 shadow-sm">
              {/* Top Profile Summary Card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-md shadow-sky-500/20 shrink-0">
                    {searchedRecord.fullName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-slate-900">{searchedRecord.fullName}</h2>
                      <span className="font-mono text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        {searchedRecord.id}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {searchedRecord.courseDepartment} • {searchedRecord.schoolName} ({searchedRecord.graduationYear})
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Target Discipline: {searchedRecord.opportunityInterests?.[0] || searchedRecord.careerInterests?.[0] || 'Global Opportunities'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-1.5">
                  <span className={`px-3 py-1 rounded-full text-xs font-black ${READINESS_TIERS[searchedRecord.tier]?.badgeColor || 'bg-slate-700 text-white'}`}>
                    Tier {searchedRecord.tier}: {READINESS_TIERS[searchedRecord.tier]?.name || 'Standard'}
                  </span>
                  <div className="text-xs font-bold text-slate-700">
                    Diagnostic Score: <span className="font-black text-slate-900">{searchedRecord.totalScore} / 70 pts</span>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    Updated: {searchedRecord.updatedAt}
                  </span>
                </div>
              </div>

              {/* Progress Milestones Bar */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Lifecycle Pipeline Progress</h3>
                  <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                    Current Stage: {searchedRecord.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {stagesList.map((stg, sIdx) => {
                    const currentIdx = stagesList.indexOf(searchedRecord.status);
                    const isPassed = sIdx <= currentIdx;
                    const isCurrent = sIdx === currentIdx;

                    return (
                      <div
                        key={stg}
                        className={`p-3 rounded-xl border transition-all ${
                          isCurrent
                            ? 'bg-sky-50 border-sky-400 text-sky-950 font-bold shadow-xs'
                            : isPassed
                            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-mono font-bold">0{sIdx + 1}</span>
                          {isPassed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 text-slate-300" />
                          )}
                        </div>
                        <p className="text-[11px] font-semibold leading-tight line-clamp-1">{stg}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Active Opportunities Dispatched */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Matched & Dispatched Opportunities</h3>
                {(searchedRecord.opportunitiesApplied || []).length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(searchedRecord.opportunitiesApplied || []).map((opp, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Send className="w-4 h-4 text-sky-600 shrink-0" />
                          <div>
                            <p className="text-xs font-bold text-slate-800">{opp}</p>
                            <span className="text-[10px] text-emerald-700 font-semibold">Dossier Dispatched to Partner</span>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
                    No partner opportunity dossiers have been dispatched yet. Complete your preparation track to unlock direct partner routing.
                  </div>
                )}
              </div>

              {/* Assigned Coach & Operational Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Admissions Coach</span>
                    <span className="text-xs font-bold text-slate-800">{searchedRecord.assignedStaff || 'Senior Coach'}</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Preparation Track: <strong className="text-slate-900">{searchedRecord.assignedTrack || 'Foundation'} Track</strong>
                  </p>
                  <p className="text-xs text-slate-500 italic">
                    "{searchedRecord.operationalNotes || 'Initial evaluation completed.'}"
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-3 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-sky-950">Next Action to Fast-Track:</h4>
                    <p className="text-xs text-sky-800 mt-1">
                      Keep your CV updated to Harvard 1-page standard and complete mock interview milestones.
                    </p>
                  </div>

                  <button
                    onClick={onNavigateToServices}
                    className="w-full py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors text-center"
                  >
                    View Upgrade Packages (₦12,000)
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-3">
              <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
              <h3 className="font-bold text-slate-800 text-base">No Student Application Found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                We could not find an application matching "<span className="font-mono">{searchQuery}</span>". Please check your ID or submit a fresh intake application.
              </p>
              <div className="pt-2 flex items-center justify-center gap-3">
                <button
                  onClick={onNavigateToDiagnostic}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                >
                  Take 70-Point Diagnostic
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
