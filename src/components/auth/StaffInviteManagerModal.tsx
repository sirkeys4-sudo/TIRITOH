import React, { useState } from 'react';
import { StaffUser, StaffInvitation, StaffRole } from '../../types/toh';
import { 
  Users, 
  UserPlus, 
  Key, 
  Mail, 
  Copy, 
  Check, 
  ShieldCheck, 
  X, 
  Sparkles, 
  Trash2, 
  Clock, 
  CheckCircle2, 
  Send,
  ExternalLink
} from 'lucide-react';

interface StaffInviteManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStaff: StaffUser;
  staffMembers: StaffUser[];
  invitations: StaffInvitation[];
  onGenerateInvite: (email: string, role: StaffRole) => StaffInvitation;
  onRevokeInvite: (inviteId: string) => void;
}

export const StaffInviteManagerModal: React.FC<StaffInviteManagerModalProps> = ({
  isOpen,
  onClose,
  currentStaff,
  staffMembers,
  invitations,
  onGenerateInvite,
  onRevokeInvite,
}) => {
  const [targetEmail, setTargetEmail] = useState('');
  const [targetRole, setTargetRole] = useState<StaffRole>('Transformation Lead');
  const [createdInvite, setCreatedInvite] = useState<StaffInvitation | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCreateInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetEmail.trim()) return;

    const newInv = onGenerateInvite(targetEmail.trim(), targetRole);
    setCreatedInvite(newInv);
    setTargetEmail('');
  };

  const handleCopyLink = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div id="staff-invite-manager-modal" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">
                Staff & Operations Access Control
              </h3>
              <p className="text-xs text-slate-300">
                Generate secure invite links & manage authorized TOH operations personnel.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Invite Generator Form */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800">
                  Invite New Staff Member to Ops Workspace
                </h4>
              </div>
              <span className="text-[11px] text-slate-500">Admin Authority: {currentStaff.name}</span>
            </div>

            <form onSubmit={handleCreateInvite} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-6 space-y-1">
                <label className="block text-xs font-bold text-slate-700">Official Staff Email:</label>
                <input
                  type="email"
                  required
                  value={targetEmail}
                  onChange={(e) => setTargetEmail(e.target.value)}
                  placeholder="e.g. coach.lead@tiri.io"
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4 space-y-1">
                <label className="block text-xs font-bold text-slate-700">Role & Permission Level:</label>
                <select
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value as StaffRole)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-900 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                >
                  <option value="Transformation Lead">Transformation Lead</option>
                  <option value="Admissions Coach">Admissions Coach</option>
                  <option value="Operations Admin">Operations Admin</option>
                  <option value="Director">Director (Full Admin)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  id="btn-submit-generate-invite"
                  className="w-full py-2.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-xs shadow-md shadow-amber-600/20 flex items-center justify-center gap-1.5 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </form>

            {/* Created Invite Feedback Banner */}
            {createdInvite && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2 text-xs animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-bold text-amber-900">
                    <CheckCircle2 className="w-4 h-4 text-amber-600" />
                    <span>Invitation Generated for {createdInvite.email}!</span>
                  </div>
                  <button
                    onClick={() => handleCopyLink(createdInvite.inviteCode, 'new-code')}
                    className="px-2.5 py-1 rounded-lg bg-amber-200/80 hover:bg-amber-300 text-amber-950 font-bold text-[11px] flex items-center gap-1 transition-colors"
                  >
                    {copiedCode === 'new-code' ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCode === 'new-code' ? 'Copied Code!' : 'Copy Code'}</span>
                  </button>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs bg-white p-2 rounded-lg border border-amber-200">
                  <span className="text-slate-500 font-sans text-[11px]">Invite Code:</span>
                  <strong className="text-amber-800 text-sm tracking-wider">{createdInvite.inviteCode}</strong>
                  <span className="text-slate-400 text-[10px] ml-auto">Expires in 14 days</span>
                </div>
              </div>
            )}
          </div>

          {/* Active Invitations List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Key className="w-3.5 h-3.5 text-amber-600" />
                <span>Pending Staff Invitations ({invitations.filter(i => i.status === 'Pending').length})</span>
              </h4>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Invited Staff</th>
                    <th className="py-2.5 px-3">Role</th>
                    <th className="py-2.5 px-3">Invite Code</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invitations.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{inv.email}</div>
                        <div className="text-[10px] text-slate-400">By {inv.invitedBy} on {inv.invitedAt}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-slate-100 font-bold text-slate-700 text-[10px]">
                          {inv.role}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono font-bold text-amber-700 text-[11px]">
                        {inv.inviteCode}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded font-black text-[10px] ${
                          inv.status === 'Accepted'
                            ? 'bg-emerald-100 text-emerald-800'
                            : inv.status === 'Pending'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right space-x-1.5">
                        <button
                          onClick={() => handleCopyLink(inv.inviteCode, inv.id)}
                          className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[10px] transition-colors"
                          title="Copy Code"
                        >
                          {copiedCode === inv.id ? 'Copied' : 'Copy'}
                        </button>
                        {inv.status === 'Pending' && (
                          <button
                            onClick={() => onRevokeInvite(inv.id)}
                            className="p-1 rounded text-rose-500 hover:bg-rose-50 transition-colors"
                            title="Revoke Invite"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Active Staff Directory */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-sky-600" />
              <span>Active Operations Staff Directory ({staffMembers.length})</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {staffMembers.map((staff) => (
                <div key={staff.id} className="p-3 rounded-xl border border-slate-200 bg-white flex items-center gap-3 shadow-xs">
                  <div className="w-9 h-9 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0">
                    {staff.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-xs text-slate-900 truncate">{staff.name}</div>
                    <div className="text-[10px] text-slate-500 truncate">{staff.email}</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="px-1.5 py-0.2 rounded bg-sky-50 text-sky-700 border border-sky-200 text-[9px] font-bold">
                        {staff.role}
                      </span>
                      <span className="text-[9px] text-emerald-600 font-semibold">• Active</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            Done Managing Team
          </button>
        </div>

      </div>
    </div>
  );
};
