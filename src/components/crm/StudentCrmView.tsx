import React, { useState, useMemo } from 'react';
import { 
  StudentRecord, 
  StudentStatus, 
  ReadinessTierCode, 
  READINESS_TIERS,
  OpportunityInterest,
  PreparationTrack,
  EngagementHistoryItem,
  StudentAlertRecord
} from '../../types/toh';
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Mail, 
  Phone, 
  ExternalLink, 
  Award, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Edit3, 
  FileText, 
  Sparkles, 
  Send,
  MoreHorizontal,
  X,
  Layers,
  MessageCircle,
  GraduationCap,
  Trash2,
  AlertTriangle,
  FileDown,
  History,
  ShieldAlert,
  Info,
  Calendar,
  Check
} from 'lucide-react';
import { generateStudentIntakePdf } from '../../utils/pdfGenerator';
import { buildStudentEngagementHistory, evaluateStudentAlerts } from '../../utils/engagementHistory';
import { EngagementTimelineView } from './EngagementTimelineView';
import { StudentEmailDraftModal } from './StudentEmailDraftModal';

interface StudentCrmViewProps {
  students: StudentRecord[];
  onUpdateStatus: (studentId: string, status: StudentStatus) => void;
  onBulkUpdateStatus?: (studentIds: string[], status: StudentStatus) => void;
  onBulkUpdateTrack?: (studentIds: string[], track: PreparationTrack) => void;
  onBulkAssignStaff?: (studentIds: string[], staff: string) => void;
  onDeleteStudents?: (studentIds: string[]) => void;
  onUpdateNotes: (studentId: string, notes: string) => void;
  customHistoryLogs?: EngagementHistoryItem[];
  onAddHistoryItem?: (item: Omit<EngagementHistoryItem, 'id'>) => void;
  onNavigateToScoring: (studentId: string) => void;
  onNavigateToPreparation: (studentId: string) => void;
  onNavigateToPartnerPacket: (studentId: string) => void;
  onOpenCopilot: (prompt?: string) => void;
  onOpenIntake: () => void;
}

export const StudentCrmView: React.FC<StudentCrmViewProps> = ({
  students,
  onUpdateStatus,
  onBulkUpdateStatus,
  onBulkUpdateTrack,
  onBulkAssignStaff,
  onDeleteStudents,
  onUpdateNotes,
  customHistoryLogs = [],
  onAddHistoryItem,
  onNavigateToScoring,
  onNavigateToPreparation,
  onNavigateToPartnerPacket,
  onOpenCopilot,
  onOpenIntake,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [alertFilter, setAlertFilter] = useState<'all' | 'delayed' | 'low_score' | 'critical'>('all');
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  const [editingNotes, setEditingNotes] = useState('');
  const [activeDrawerTab, setActiveDrawerTab] = useState<'details' | 'timeline'>('details');

  // Bulk Selection State
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkStatusTarget, setBulkStatusTarget] = useState<StudentStatus>('In Preparation');
  const [bulkTrackTarget, setBulkTrackTarget] = useState<PreparationTrack>('Intermediate');
  const [bulkStaffTarget, setBulkStaffTarget] = useState<string>('Adepegba Oyindamola (Executive Director)');
  const [bulkSuccessMessage, setBulkSuccessMessage] = useState<string | null>(null);

  // Delete Confirmation Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [singleDeleteTarget, setSingleDeleteTarget] = useState<StudentRecord | null>(null);

  // Email Draft Modal State
  const [emailModalStudent, setEmailModalStudent] = useState<StudentRecord | null>(null);

  const allStatuses: StudentStatus[] = [
    'New Lead',
    'Under Review',
    'Needs Preparation',
    'In Preparation',
    'Qualified',
    'Submitted',
    'Successful',
    'Alumni'
  ];

  const getStatusBadge = (status: StudentStatus) => {
    switch (status) {
      case 'New Lead':
        return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Under Review':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Needs Preparation':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'In Preparation':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'Qualified':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Submitted':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Successful':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Alumni':
        return 'bg-teal-100 text-teal-800 border-teal-200';
    }
  };

  // Map of student alerts
  const studentAlertsMap = useMemo(() => {
    const map = new Map<string, StudentAlertRecord[]>();
    students.forEach(s => {
      map.set(s.id, evaluateStudentAlerts(s));
    });
    return map;
  }, [students]);

  // Aggregate stats
  const totalAlertsCount = useMemo(() => {
    let count = 0;
    studentAlertsMap.forEach(alerts => {
      count += alerts.length;
    });
    return count;
  }, [studentAlertsMap]);

  const delayedStudentsCount = useMemo(() => {
    return students.filter(s => {
      const alerts = studentAlertsMap.get(s.id) || [];
      return alerts.some(a => a.alertType === 'packet_delayed');
    }).length;
  }, [students, studentAlertsMap]);

  const lowScoreStudentsCount = useMemo(() => {
    return students.filter(s => s.totalScore < 35).length;
  }, [students]);

  // Filtered Students logic
  const filteredStudents = students.filter(s => {
    const term = (searchTerm || '').trim().toLowerCase();
    const matchSearch = 
      !term ||
      (s.fullName || '').toLowerCase().includes(term) ||
      (s.id || '').toLowerCase().includes(term) ||
      (s.schoolName || '').toLowerCase().includes(term) ||
      (s.courseDepartment || '').toLowerCase().includes(term) ||
      (s.email || '').toLowerCase().includes(term);
    
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    const matchTier = tierFilter === 'all' || s.tier === tierFilter;

    // Alert filter
    let matchAlert = true;
    const alerts = studentAlertsMap.get(s.id) || [];
    if (alertFilter === 'delayed') {
      matchAlert = alerts.some(a => a.alertType === 'packet_delayed');
    } else if (alertFilter === 'low_score') {
      matchAlert = s.totalScore < 35;
    } else if (alertFilter === 'critical') {
      matchAlert = alerts.some(a => a.severity === 'critical');
    }

    return matchSearch && matchStatus && matchTier && matchAlert;
  });

  // Checkbox Selection handlers
  const handleToggleSelectOne = (studentId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds(prev => 
      prev.includes(studentId) ? prev.filter(id => id !== studentId) : [...prev, studentId]
    );
  };

  const handleToggleSelectAll = () => {
    if (selectedIds.length === filteredStudents.length && filteredStudents.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredStudents.map(s => s.id));
    }
  };

  const handleBulkApplyStatus = () => {
    if (selectedIds.length === 0) return;
    if (onBulkUpdateStatus) {
      onBulkUpdateStatus(selectedIds, bulkStatusTarget);
    } else {
      selectedIds.forEach(id => onUpdateStatus(id, bulkStatusTarget));
    }
    setBulkSuccessMessage(`Updated status to "${bulkStatusTarget}" for ${selectedIds.length} candidate(s).`);
    setTimeout(() => setBulkSuccessMessage(null), 3500);
  };

  const handleBulkApplyTrack = () => {
    if (selectedIds.length === 0) return;
    if (onBulkUpdateTrack) {
      onBulkUpdateTrack(selectedIds, bulkTrackTarget);
    }
    setBulkSuccessMessage(`Assigned "${bulkTrackTarget}" Track to ${selectedIds.length} candidate(s).`);
    setTimeout(() => setBulkSuccessMessage(null), 3500);
  };

  const handleBulkApplyStaff = () => {
    if (selectedIds.length === 0) return;
    if (onBulkAssignStaff) {
      onBulkAssignStaff(selectedIds, bulkStaffTarget);
    }
    setBulkSuccessMessage(`Assigned lead "${bulkStaffTarget.split('(')[0]}" to ${selectedIds.length} candidate(s).`);
    setTimeout(() => setBulkSuccessMessage(null), 3500);
  };

  // Delete Selection Confirmed
  const handleConfirmDelete = () => {
    if (singleDeleteTarget) {
      if (onDeleteStudents) {
        onDeleteStudents([singleDeleteTarget.id]);
      }
      setSelectedIds(prev => prev.filter(id => id !== singleDeleteTarget.id));
      if (selectedStudent?.id === singleDeleteTarget.id) {
        setSelectedStudent(null);
      }
      setBulkSuccessMessage(`Permanently deleted student record "${singleDeleteTarget.fullName}" (${singleDeleteTarget.id}).`);
      setSingleDeleteTarget(null);
      setIsDeleteModalOpen(false);
    } else if (selectedIds.length > 0) {
      if (onDeleteStudents) {
        onDeleteStudents(selectedIds);
      }
      setBulkSuccessMessage(`Permanently deleted ${selectedIds.length} selected student record(s) from CRM.`);
      if (selectedStudent && selectedIds.includes(selectedStudent.id)) {
        setSelectedStudent(null);
      }
      setSelectedIds([]);
      setIsDeleteModalOpen(false);
    }
    setTimeout(() => setBulkSuccessMessage(null), 4000);
  };

  const handleExportSelectedCsv = () => {
    const targetStudents = students.filter(s => selectedIds.includes(s.id));
    if (targetStudents.length === 0) return;

    const headers = [
      'Student ID', 
      'Full Name', 
      'Gender', 
      'Age Range', 
      'Email', 
      'Phone', 
      'WhatsApp', 
      'School Name', 
      'Department', 
      'Current Level', 
      'Graduation Year', 
      'CGPA', 
      'Total Score', 
      'Tier', 
      'Status', 
      'Assigned Track', 
      'Assigned Staff', 
      'Target Opportunities', 
      'Services Count'
    ];

    const rows = targetStudents.map(s => [
      s.id,
      `"${s.fullName.replace(/"/g, '""')}"`,
      s.gender,
      s.ageRange,
      s.email,
      `"${s.phoneNumber}"`,
      `"${s.whatsappNumber}"`,
      `"${s.schoolName.replace(/"/g, '""')}"`,
      `"${s.courseDepartment.replace(/"/g, '""')}"`,
      s.currentLevel,
      s.graduationYear,
      `"${s.cgpaRange || ''}"`,
      s.totalScore.toString(),
      s.tier,
      s.status,
      s.assignedTrack,
      `"${s.assignedStaff}"`,
      `"${(s.opportunityInterests || []).join('; ')}"`,
      (s.servicesUsed || []).length.toString()
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TOH_Bulk_Export_${selectedIds.length}_Students_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleOpenStudentDrawer = (s: StudentRecord) => {
    setSelectedStudent(s);
    setEditingNotes(s.operationalNotes);
    setActiveDrawerTab('details');
  };

  const handleSaveNotes = () => {
    if (selectedStudent) {
      onUpdateNotes(selectedStudent.id, editingNotes);
      setSelectedStudent(prev => prev ? { ...prev, operationalNotes: editingNotes } : null);
      if (onAddHistoryItem) {
        onAddHistoryItem({
          studentId: selectedStudent.id,
          timestamp: new Date().toISOString().split('T')[0],
          type: 'staff_note',
          title: 'Staff Note Updated',
          description: editingNotes,
          actor: selectedStudent.assignedStaff || 'Staff Coach',
          badge: 'Note'
        });
      }
      setBulkSuccessMessage(`Saved operational notes for ${selectedStudent.fullName}.`);
      setTimeout(() => setBulkSuccessMessage(null), 3000);
    }
  };

  const handleExportCsv = () => {
    const headers = ['Student ID', 'Full Name', 'Email', 'WhatsApp', 'School', 'Department', 'Readiness Score', 'Tier', 'Status', 'Assigned Track', 'Assigned Staff'];
    const rows = students.map(s => [
      s.id,
      `"${s.fullName.replace(/"/g, '""')}"`,
      s.email,
      s.whatsappNumber,
      `"${s.schoolName.replace(/"/g, '""')}"`,
      `"${s.courseDepartment.replace(/"/g, '""')}"`,
      s.totalScore,
      s.tier,
      s.status,
      s.assignedTrack,
      `"${s.assignedStaff}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `TOH_Student_CRM_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Selected students list for confirmation modal
  const targetedStudentsForDelete = useMemo(() => {
    if (singleDeleteTarget) return [singleDeleteTarget];
    return students.filter(s => selectedIds.includes(s.id));
  }, [singleDeleteTarget, selectedIds, students]);

  return (
    <div id="toh-crm-view" className="flex-1 overflow-y-auto bg-slate-50 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* System Header Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-sky-500 text-[10px] font-extrabold tracking-wider uppercase text-white">
                  SYSTEM 04
                </span>
                <span className="text-xs font-semibold text-slate-400">The Operational Brain</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Student CRM & Lifecycle Engine
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Tracks candidate lifecycle stages, 70-point readiness assessments, automated delay alerts, and timeline histories.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                id="btn-crm-export-csv"
                onClick={handleExportCsv}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Full Registry CSV</span>
              </button>

              <button
                id="btn-crm-add-new-student"
                onClick={onOpenIntake}
                className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-md shadow-sky-500/20 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Student Record</span>
              </button>
            </div>
          </div>
        </div>

        {/* Automated Operational Alerts & Triggers Banner */}
        {totalAlertsCount > 0 && (
          <div className="bg-gradient-to-r from-amber-950/90 via-slate-900 to-rose-950/90 text-white rounded-2xl p-4 border border-amber-500/30 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-sm text-white">
                      Automated Pipeline Risk Triggers ({totalAlertsCount} Active Flags)
                    </h4>
                    <span className="px-2 py-0.2 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-black border border-rose-500/30">
                      Live Monitor
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    {delayedStudentsCount} packet(s) delayed beyond 5 days • {lowScoreStudentsCount} candidate(s) below readiness threshold (&lt;35 pts)
                  </p>
                </div>
              </div>

              {/* Alert Quick Filter Chips */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setAlertFilter('all')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    alertFilter === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  All ({students.length})
                </button>
                <button
                  onClick={() => setAlertFilter('delayed')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 ${
                    alertFilter === 'delayed'
                      ? 'bg-amber-500 text-slate-950 shadow-xs'
                      : 'bg-slate-800 text-amber-300 hover:bg-slate-700'
                  }`}
                >
                  <Clock className="w-3 h-3" />
                  <span>Delayed &gt;5 Days ({delayedStudentsCount})</span>
                </button>
                <button
                  onClick={() => setAlertFilter('low_score')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 ${
                    alertFilter === 'low_score'
                      ? 'bg-rose-500 text-white shadow-xs'
                      : 'bg-slate-800 text-rose-300 hover:bg-slate-700'
                  }`}
                >
                  <Award className="w-3 h-3" />
                  <span>Low Score &lt;35 ({lowScoreStudentsCount})</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 8-Stage Lifecycle Stage Filter Pills */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Lifecycle Pipeline Stages ({students.length} Total Leads)</span>
            <button 
              onClick={() => { setStatusFilter('all'); setTierFilter('all'); setAlertFilter('all'); setSearchTerm(''); }}
              className="text-xs text-sky-600 hover:underline font-semibold"
            >
              Reset Filters
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                statusFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All ({students.length})
            </button>

            {allStatuses.map(status => {
              const count = students.filter(s => s.status === status).length;
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 border transition-all ${
                    statusFilter === status
                      ? 'bg-sky-500 text-white border-sky-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{status}</span>
                  <span className="ml-1.5 text-[10px] opacity-80">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, ID, school, or skill..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Tier Filter */}
            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="all">All Tiers (T1 – T5)</option>
              <option value="T1">T1 • Unprepared (0-20)</option>
              <option value="T2">T2 • Developing (21-35)</option>
              <option value="T3">T3 • Application-Ready (36-50)</option>
              <option value="T4">T4 • Competitive (51-60)</option>
              <option value="T5">T5 • Elite Candidate (61-70)</option>
            </select>
          </div>
        </div>

        {/* Bulk Action Floating / Sticky Action Bar */}
        {selectedIds.length > 0 && (
          <div className="bg-slate-900 text-white rounded-2xl p-4 border border-sky-500/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sticky top-4 z-30 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-sky-500 text-white flex items-center justify-center font-black text-xs">
                {selectedIds.length}
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-white">
                  {selectedIds.length} candidate{selectedIds.length > 1 ? 's' : ''} selected
                </h4>
                <p className="text-[11px] text-slate-400">Perform mass actions across student lifecycle pipeline</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
              {/* Bulk Status Select */}
              <div className="flex items-center gap-1.5 bg-slate-800 p-1 rounded-xl border border-slate-700">
                <select
                  value={bulkStatusTarget}
                  onChange={(e) => setBulkStatusTarget(e.target.value as StudentStatus)}
                  className="bg-transparent text-xs font-bold text-white px-2 py-1 focus:outline-none cursor-pointer"
                >
                  {allStatuses.map(st => (
                    <option key={st} value={st} className="bg-slate-900 text-white">{st}</option>
                  ))}
                </select>
                <button
                  id="btn-apply-bulk-status"
                  onClick={handleBulkApplyStatus}
                  className="px-3 py-1 bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
                >
                  Set Status
                </button>
              </div>

              {/* Bulk Track Select */}
              <div className="flex items-center gap-1.5 bg-slate-800 p-1 rounded-xl border border-slate-700">
                <select
                  value={bulkTrackTarget}
                  onChange={(e) => setBulkTrackTarget(e.target.value as PreparationTrack)}
                  className="bg-transparent text-xs font-bold text-white px-2 py-1 focus:outline-none cursor-pointer"
                >
                  <option value="Foundation" className="bg-slate-900 text-white">Foundation Track</option>
                  <option value="Intermediate" className="bg-slate-900 text-white">Intermediate Track</option>
                  <option value="Advanced" className="bg-slate-900 text-white">Advanced Track</option>
                </select>
                <button
                  id="btn-apply-bulk-track"
                  onClick={handleBulkApplyTrack}
                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
                >
                  Assign Track
                </button>
              </div>

              {/* Bulk Export CSV */}
              <button
                id="btn-bulk-export-csv"
                onClick={handleExportSelectedCsv}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
                title="Download CSV for selected candidates"
              >
                <Download className="w-3.5 h-3.5 text-sky-400" />
                <span>Export ({selectedIds.length})</span>
              </button>

              {/* Delete Selected Button */}
              <button
                id="btn-bulk-delete-selected"
                onClick={() => {
                  setSingleDeleteTarget(null);
                  setIsDeleteModalOpen(true);
                }}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-md shadow-rose-600/30 transition-all active:scale-95"
                title="Permanently remove selected candidates with confirmation"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Selected ({selectedIds.length})</span>
              </button>

              {/* Clear Selection */}
              <button
                onClick={() => setSelectedIds([])}
                className="px-2.5 py-1.5 text-xs text-slate-400 hover:text-white font-semibold transition-colors"
              >
                Deselect
              </button>
            </div>
          </div>
        )}

        {/* Success Alert Banner */}
        {bulkSuccessMessage && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center justify-between shadow-xs animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{bulkSuccessMessage}</span>
            </div>
            <button onClick={() => setBulkSuccessMessage(null)} className="text-emerald-700 hover:text-emerald-950 font-black">
              ×
            </button>
          </div>
        )}

        {/* Main CRM Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-3 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={selectedIds.length === filteredStudents.length && filteredStudents.length > 0}
                      onChange={handleToggleSelectAll}
                      className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 cursor-pointer border-slate-300"
                      title="Select / Deselect all students in view"
                    />
                  </th>
                  <th className="py-3 px-4">Student ID & Name</th>
                  <th className="py-3 px-4">Readiness & Alerts</th>
                  <th className="py-3 px-4">Institution & Major</th>
                  <th className="py-3 px-4">Monetization / Services</th>
                  <th className="py-3 px-4">Lifecycle Status</th>
                  <th className="py-3 px-4">Staff Lead</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-slate-400">
                      No student records matched your current filters.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map(student => {
                    const tierInfo = READINESS_TIERS[student.tier];
                    const isSelected = selectedIds.includes(student.id);
                    const alerts = studentAlertsMap.get(student.id) || [];
                    const hasDelayAlert = alerts.some(a => a.alertType === 'packet_delayed');
                    const hasLowScoreAlert = alerts.some(a => a.alertType === 'low_readiness_score');

                    return (
                      <tr 
                        key={student.id} 
                        className={`transition-colors cursor-pointer ${
                          isSelected ? 'bg-sky-50/70 hover:bg-sky-50' : 'hover:bg-slate-50/80'
                        }`}
                        onClick={() => handleOpenStudentDrawer(student)}
                      >
                        <td className="py-3.5 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={(e) => handleToggleSelectOne(student.id, e as any)}
                            className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 cursor-pointer border-slate-300"
                          />
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-xs shrink-0">
                              {student.fullName.charAt(0)}
                            </div>
                            <div>
                              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                                <span>{student.fullName}</span>
                              </div>
                              <div className="text-[11px] text-slate-400 font-mono">{student.id}</div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black ${tierInfo.badgeColor}`}>
                              {student.tier}
                            </span>
                            <span className="font-mono font-bold text-slate-900 text-xs">
                              {student.totalScore}/70
                            </span>
                          </div>
                          
                          {/* Alert badges */}
                          <div className="flex flex-wrap gap-1 mt-1">
                            {hasDelayAlert && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 font-bold text-[9px] flex items-center gap-0.5">
                                <Clock className="w-2.5 h-2.5" /> Delay &gt;5d
                              </span>
                            )}
                            {hasLowScoreAlert && (
                              <span className="px-1.5 py-0.2 rounded bg-rose-100 text-rose-800 font-bold text-[9px] flex items-center gap-0.5">
                                <AlertTriangle className="w-2.5 h-2.5" /> &lt;35 pts
                              </span>
                            )}
                            {!hasDelayAlert && !hasLowScoreAlert && (
                              <span className="text-[10px] text-slate-400">{tierInfo.name}</span>
                            )}
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900 truncate max-w-[180px]">{student.schoolName}</div>
                          <div className="text-[11px] text-slate-500 truncate max-w-[180px]">
                            {student.courseDepartment} ({student.currentLevel})
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-1">
                            <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                              student.canPayPreparation ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {student.canPayPreparation ? 'Paid Tier' : 'Free Pathway'}
                            </span>
                            {student.interestedInFastTrack && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 font-bold">
                                Fast-Track
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate mt-0.5">
                            {student.servicesUsed.length} services used
                          </div>
                        </td>

                        <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                          <select
                            value={student.status}
                            onChange={(e) => onUpdateStatus(student.id, e.target.value as StudentStatus)}
                            className={`px-2 py-1 rounded-lg text-xs font-bold border focus:outline-none cursor-pointer ${getStatusBadge(student.status)}`}
                          >
                            {allStatuses.map(st => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-medium text-slate-800">{student.assignedStaff.split('(')[0]}</div>
                          <div className="text-[10px] text-slate-400">{student.assignedTrack} Track</div>
                        </td>

                        <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Email Draft Quick Action */}
                            <button
                              onClick={() => setEmailModalStudent(student)}
                              className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 border border-indigo-200 transition-colors"
                              title="Generate Outreach Email Draft"
                            >
                              <Mail className="w-4 h-4" />
                            </button>

                            {/* Download PDF Quick Action */}
                            <button
                              onClick={() => generateStudentIntakePdf(student)}
                              className="p-1.5 rounded-lg text-sky-600 hover:bg-sky-50 border border-sky-200 transition-colors"
                              title="Download Intake Report PDF"
                            >
                              <FileDown className="w-4 h-4" />
                            </button>

                            {/* Inspect Drawer Action */}
                            <button
                              onClick={() => handleOpenStudentDrawer(student)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                              title="Inspect Student Record"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Student Inspection Drawer / Modal */}
        {selectedStudent && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-end p-0 sm:p-4">
            <div className="bg-white w-full sm:max-w-2xl h-full sm:h-[92vh] sm:rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-slate-200 bg-slate-900 text-white flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500 text-white">
                      {selectedStudent.id}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${READINESS_TIERS[selectedStudent.tier].badgeColor}`}>
                      Tier {selectedStudent.tier} ({selectedStudent.totalScore}/70)
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{selectedStudent.fullName}</h3>
                  <p className="text-xs text-slate-300">
                    {selectedStudent.schoolName} • {selectedStudent.courseDepartment} ({selectedStudent.currentLevel})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Email Draft Button in Header */}
                  <button
                    id="btn-drawer-email-draft"
                    onClick={() => setEmailModalStudent(selectedStudent)}
                    className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
                    title="Generate Templated Outreach Email Draft"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email Drafts</span>
                  </button>

                  {/* Download PDF button in Header */}
                  <button
                    id="btn-drawer-download-pdf"
                    onClick={() => generateStudentIntakePdf(selectedStudent)}
                    className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
                    title="Download Official PDF Dossier"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Intake Report (PDF)</span>
                  </button>

                  <button
                    onClick={() => setSelectedStudent(null)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Drawer Tab Navigation */}
              <div className="px-6 border-b border-slate-200 bg-slate-50 flex items-center gap-4 text-xs font-bold">
                <button
                  onClick={() => setActiveDrawerTab('details')}
                  className={`py-3 border-b-2 flex items-center gap-1.5 transition-colors ${
                    activeDrawerTab === 'details'
                      ? 'border-sky-600 text-sky-700'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Profile & Diagnostics</span>
                </button>

                <button
                  onClick={() => setActiveDrawerTab('timeline')}
                  className={`py-3 border-b-2 flex items-center gap-1.5 transition-colors ${
                    activeDrawerTab === 'timeline'
                      ? 'border-sky-600 text-sky-700'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <History className="w-3.5 h-3.5" />
                  <span>Engagement History Timeline</span>
                </button>
              </div>

              {/* Drawer Content Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {activeDrawerTab === 'timeline' ? (
                  /* Visual Engagement Timeline Component */
                  <EngagementTimelineView
                    student={selectedStudent}
                    historyItems={buildStudentEngagementHistory(selectedStudent, customHistoryLogs)}
                    onAddHistoryItem={(item) => {
                      if (onAddHistoryItem) onAddHistoryItem(item);
                    }}
                  />
                ) : (
                  /* Standard Details & Diagnostics Tab */
                  <>
                    {/* Status & Quick Actions */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <button
                        onClick={() => {
                          onNavigateToScoring(selectedStudent.id);
                          setSelectedStudent(null);
                        }}
                        className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left"
                      >
                        <Award className="w-4 h-4 text-sky-600 mb-1" />
                        <span className="text-xs font-bold text-slate-900 block">70-Pt Scoring</span>
                        <span className="text-[10px] text-slate-500">Edit diagnostics</span>
                      </button>

                      <button
                        onClick={() => {
                          onNavigateToPreparation(selectedStudent.id);
                          setSelectedStudent(null);
                        }}
                        className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left"
                      >
                        <Layers className="w-4 h-4 text-indigo-600 mb-1" />
                        <span className="text-xs font-bold text-slate-900 block">Prep Track</span>
                        <span className="text-[10px] text-slate-500">{selectedStudent.assignedTrack}</span>
                      </button>

                      <button
                        onClick={() => {
                          onNavigateToPartnerPacket(selectedStudent.id);
                          setSelectedStudent(null);
                        }}
                        className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left"
                      >
                        <Send className="w-4 h-4 text-emerald-600 mb-1" />
                        <span className="text-xs font-bold text-slate-900 block">Partner Packet</span>
                        <span className="text-[10px] text-slate-500">Structured Dossier</span>
                      </button>

                      <button
                        onClick={() => onOpenCopilot(`Review ${selectedStudent.fullName}'s profile and suggest optimal global opportunities.`)}
                        className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left"
                      >
                        <Sparkles className="w-4 h-4 text-purple-600 mb-1" />
                        <span className="text-xs font-bold text-slate-900 block">AI Advisory</span>
                        <span className="text-[10px] text-slate-500">Generate insights</span>
                      </button>
                    </div>

                    {/* Active Alerts in Drawer */}
                    {studentAlertsMap.get(selectedStudent.id)?.length ? (
                      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
                        <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          <span>Active Automated Alert Flags</span>
                        </div>
                        <div className="space-y-1.5">
                          {studentAlertsMap.get(selectedStudent.id)!.map((alt) => (
                            <div key={alt.id} className="p-2.5 rounded-lg bg-white border border-amber-200 text-xs">
                              <div className="font-bold text-slate-900">{alt.title}</div>
                              <div className="text-slate-600 text-[11px] mt-0.5">{alt.message}</div>
                              <div className="text-[10px] font-bold text-amber-800 mt-1">
                                Action: {alt.actionRecommended}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {/* Contact & Demographics */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                      <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wide">Contact & Location</h4>
                      <div className="grid grid-cols-2 gap-2 text-slate-600">
                        <div><strong>Email:</strong> {selectedStudent.email}</div>
                        <div><strong>WhatsApp:</strong> {selectedStudent.whatsappNumber}</div>
                        <div><strong>Location:</strong> {selectedStudent.state}, {selectedStudent.country}</div>
                        <div><strong>Commitment:</strong> {selectedStudent.weeklyCommitmentHours} hrs/wk</div>
                      </div>
                    </div>

                    {/* 7-Dimension Score Breakdown */}
                    <div className="space-y-3">
                      <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wide">
                        70-Point Readiness Diagnostic Breakdown
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">CV Quality</span>
                          <span className="font-bold text-slate-900">{selectedStudent.scores.cvQuality}/10</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Communication</span>
                          <span className="font-bold text-slate-900">{selectedStudent.scores.communication}/10</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">LinkedIn</span>
                          <span className="font-bold text-slate-900">{selectedStudent.scores.linkedInPresence}/10</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Experience</span>
                          <span className="font-bold text-slate-900">{selectedStudent.scores.experience}/10</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Portfolio</span>
                          <span className="font-bold text-slate-900">{selectedStudent.scores.portfolio}/10</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Professionalism</span>
                          <span className="font-bold text-slate-900">{selectedStudent.scores.professionalism}/10</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Responsiveness</span>
                          <span className="font-bold text-slate-900">{selectedStudent.scores.responsiveness}/10</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-900 text-white font-bold">
                          <span className="text-[10px] text-slate-400 block">Total Score</span>
                          <span>{selectedStudent.totalScore}/70</span>
                        </div>
                      </div>
                    </div>

                    {/* Interests & Targets */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wide">Target Opportunities & Careers</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedStudent.opportunityInterests.map(opp => (
                          <span key={opp} className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                            {opp}
                          </span>
                        ))}
                        {selectedStudent.careerInterests.map(car => (
                          <span key={car} className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
                            {car}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Operational Notes Editor */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wide">
                          Operational Intelligence & Coach Notes
                        </h4>
                        <button
                          onClick={handleSaveNotes}
                          className="text-xs font-bold text-sky-600 hover:text-sky-700"
                        >
                          Save Notes
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        value={editingNotes}
                        onChange={(e) => setEditingNotes(e.target.value)}
                        className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    {/* Danger Zone: Delete single student */}
                    <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Record ID: {selectedStudent.id}</span>
                      <button
                        onClick={() => {
                          setSingleDeleteTarget(selectedStudent);
                          setIsDeleteModalOpen(true);
                        }}
                        className="px-3 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Record</span>
                      </button>
                    </div>
                  </>
                )}

              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal to Prevent Accidental Data Loss */}
        {isDeleteModalOpen && (
          <div id="delete-confirmation-modal" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl border border-rose-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              
              {/* Modal Top */}
              <div className="p-6 bg-rose-50 border-b border-rose-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-rose-600/30">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Confirm Permanent Record Deletion
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    You are about to delete <strong className="text-rose-700">{targetedStudentsForDelete.length}</strong> candidate record(s) from the TOH Student CRM.
                  </p>
                </div>
              </div>

              {/* List of Affected Candidates */}
              <div className="p-6 space-y-4">
                <div className="text-xs text-slate-600">
                  This action <strong className="text-slate-900">cannot be undone</strong>. The following records and their associated 70-point diagnostic evaluations, preparation track logs, and dossier records will be purged:
                </div>

                <div className="max-h-48 overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-xl bg-slate-50 p-2">
                  {targetedStudentsForDelete.map((s) => (
                    <div key={s.id} className="p-2 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-slate-900">{s.fullName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{s.id} • {s.schoolName}</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black ${READINESS_TIERS[s.tier].badgeColor}`}>
                        Tier {s.tier} ({s.totalScore}/70)
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                  <Info className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    To preserve data before deleting, you can download a CSV export from the bulk action bar.
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  id="btn-cancel-delete"
                  onClick={() => {
                    setIsDeleteModalOpen(false);
                    setSingleDeleteTarget(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  id="btn-confirm-delete-permanent"
                  onClick={handleConfirmDelete}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-md shadow-rose-600/30 flex items-center gap-1.5 transition-all active:scale-95"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Permanently Delete ({targetedStudentsForDelete.length})</span>
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Student Email Draft Outreach Modal */}
        <StudentEmailDraftModal
          isOpen={!!emailModalStudent}
          onClose={() => setEmailModalStudent(null)}
          student={emailModalStudent}
          historyLogs={emailModalStudent ? buildStudentEngagementHistory(emailModalStudent, customHistoryLogs) : []}
          staffName={emailModalStudent?.assignedStaff?.split('(')[0] || 'Admissions Lead'}
        />

      </div>
    </div>
  );
};
