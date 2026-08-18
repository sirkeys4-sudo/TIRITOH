import React, { useState } from 'react';
import { StudentRecord, EngagementHistoryItem, EngagementEventType } from '../../types/toh';
import { 
  History, 
  Plus, 
  Award, 
  Repeat, 
  Send, 
  CheckCircle2, 
  AlertTriangle, 
  MessageSquare, 
  Clock, 
  User, 
  Sparkles,
  Calendar,
  Briefcase,
  ChevronDown,
  Check
} from 'lucide-react';

interface EngagementTimelineViewProps {
  student: StudentRecord;
  historyItems: EngagementHistoryItem[];
  onAddHistoryItem: (item: Omit<EngagementHistoryItem, 'id'>) => void;
}

export const EngagementTimelineView: React.FC<EngagementTimelineViewProps> = ({
  student,
  historyItems,
  onAddHistoryItem
}) => {
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newType, setNewType] = useState<EngagementEventType>('staff_note');
  const [newActor, setNewActor] = useState(student.assignedStaff || 'Transformation Lead');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;

    onAddHistoryItem({
      studentId: student.id,
      timestamp: new Date().toISOString().split('T')[0],
      type: newType,
      title: newTitle.trim(),
      description: newDesc.trim(),
      actor: newActor,
      badge: 'Coach Log'
    });

    setNewTitle('');
    setNewDesc('');
    setIsAddingEvent(false);
  };

  const getEventIcon = (type: EngagementEventType) => {
    switch (type) {
      case 'status_change':
        return <Repeat className="w-4 h-4 text-sky-600" />;
      case 'diagnostic_evaluated':
        return <Award className="w-4 h-4 text-amber-600" />;
      case 'track_assigned':
        return <Briefcase className="w-4 h-4 text-indigo-600" />;
      case 'service_booked':
      case 'service_completed':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'packet_sent':
        return <Send className="w-4 h-4 text-purple-600" />;
      case 'alert_triggered':
        return <AlertTriangle className="w-4 h-4 text-rose-600" />;
      case 'staff_note':
      default:
        return <MessageSquare className="w-4 h-4 text-slate-600" />;
    }
  };

  const getEventBg = (type: EngagementEventType) => {
    switch (type) {
      case 'status_change':
        return 'bg-sky-50 border-sky-200';
      case 'diagnostic_evaluated':
        return 'bg-amber-50 border-amber-200';
      case 'track_assigned':
        return 'bg-indigo-50 border-indigo-200';
      case 'service_booked':
      case 'service_completed':
        return 'bg-emerald-50 border-emerald-200';
      case 'packet_sent':
        return 'bg-purple-50 border-purple-200';
      case 'alert_triggered':
        return 'bg-rose-50 border-rose-200';
      case 'staff_note':
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  return (
    <div id="student-engagement-timeline" className="space-y-4">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-sky-100 text-sky-700">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-extrabold text-xs uppercase tracking-wide text-slate-900">
              Visual Engagement & Lifecycle History
            </h4>
            <p className="text-[11px] text-slate-500">
              Chronological ledger of status changes, diagnostic scores, services & packet transmissions.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsAddingEvent(!isAddingEvent)}
          className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
        >
          <Plus className="w-3.5 h-3.5 text-sky-400" />
          <span>{isAddingEvent ? 'Cancel Log' : 'Log Event'}</span>
        </button>
      </div>

      {/* Add Event Form */}
      {isAddingEvent && (
        <form onSubmit={handleAddSubmit} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 animate-in fade-in">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">Record New Interaction / Milestone</span>
            <span className="text-[10px] text-slate-400 font-mono">Date: Today</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-700">Milestone Event Type:</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as EngagementEventType)}
                className="w-full p-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800"
              >
                <option value="staff_note">Staff Coaching & Advisory Note</option>
                <option value="service_completed">Service Completed / Delivered</option>
                <option value="status_change">Lifecycle Status Update</option>
                <option value="packet_sent">Partner Application Packet Sent</option>
                <option value="diagnostic_evaluated">Diagnostic Re-Evaluation</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-700">Recorded By (Actor):</label>
              <input
                type="text"
                value={newActor}
                onChange={(e) => setNewActor(e.target.value)}
                className="w-full p-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">Milestone Title:</label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Conducted 60-min Mock Interview for Rhodes Fellowship"
              className="w-full p-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">Detailed Observations & Outcomes:</label>
            <textarea
              rows={2}
              required
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Key notes, feedback, and action deliverables..."
              className="w-full p-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsAddingEvent(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-xs flex items-center gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Commit to Timeline</span>
            </button>
          </div>
        </form>
      )}

      {/* Timeline Stream */}
      <div className="relative pl-6 space-y-4 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
        {historyItems.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-xs">
            No engagement events recorded yet.
          </div>
        ) : (
          historyItems.map((item, index) => (
            <div key={item.id || index} className="relative group">
              {/* Icon Marker on line */}
              <div className={`absolute -left-6 top-1.5 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center shadow-xs ${getEventBg(item.type)}`}>
                {getEventIcon(item.type)}
              </div>

              {/* Event Card */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-xs hover:border-slate-300 transition-all space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h5 className="text-xs font-extrabold text-slate-900 leading-tight">
                      {item.title}
                    </h5>
                    {item.badge && (
                      <span className="px-1.5 py-0.2 rounded text-[9px] font-black uppercase tracking-wider bg-slate-100 text-slate-700">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{item.timestamp}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center gap-1.5 pt-1 text-[10px] text-slate-400 font-medium border-t border-slate-50">
                  <User className="w-3 h-3 text-slate-400" />
                  <span>By: <strong className="text-slate-700">{item.actor}</strong></span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
