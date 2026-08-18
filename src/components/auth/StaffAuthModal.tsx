import React, { useState } from 'react';
import { StaffUser, StaffInvitation, StaffRole } from '../../types/toh';
import { 
  ShieldCheck, 
  Lock, 
  Key, 
  Mail, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Users, 
  Sparkles, 
  X,
  Building,
  UserCheck
} from 'lucide-react';

interface StaffAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  staffMembers: StaffUser[];
  invitations: StaffInvitation[];
  onStaffAuthenticated: (staff: StaffUser) => void;
  onRedeemInvite: (inviteCode: string, name: string, email: string) => { success: boolean; staff?: StaffUser; error?: string };
}

export const StaffAuthModal: React.FC<StaffAuthModalProps> = ({
  isOpen,
  onClose,
  staffMembers,
  invitations,
  onStaffAuthenticated,
  onRedeemInvite,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'invite'>('login');
  
  // Login State
  const [selectedStaffId, setSelectedStaffId] = useState<string>(staffMembers[0]?.id || '');
  const [password, setPassword] = useState<string>('••••••••');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Invite Redemption State
  const [inviteCodeInput, setInviteCodeInput] = useState<string>('');
  const [inviteName, setInviteName] = useState<string>('');
  const [inviteEmail, setInviteEmail] = useState<string>('');
  const [inviteError, setInviteError] = useState<string | null>(null);
  const [inviteSuccess, setInviteSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const staff = staffMembers.find(s => s.id === selectedStaffId);
    if (!staff) {
      setLoginError('Invalid staff account selected.');
      return;
    }
    setLoginError(null);
    onStaffAuthenticated(staff);
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteCodeInput.trim()) {
      setInviteError('Please enter an Admin Invite Code.');
      return;
    }
    if (!inviteName.trim() || !inviteEmail.trim()) {
      setInviteError('Please provide your full name and official staff email.');
      return;
    }

    const result = onRedeemInvite(inviteCodeInput.trim(), inviteName.trim(), inviteEmail.trim());
    if (result.success && result.staff) {
      setInviteSuccess(`Invitation verified! Welcome, ${result.staff.name} (${result.staff.role}).`);
      setTimeout(() => {
        onStaffAuthenticated(result.staff!);
      }, 1000);
    } else {
      setInviteError(result.error || 'Invalid or expired invite code.');
    }
  };

  return (
    <div id="staff-auth-modal" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden text-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Top Branding */}
        <div className="p-6 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 border-b border-slate-800 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-white">Staff / Ops Gateway</h3>
                <span className="px-1.5 py-0.2 rounded bg-amber-500 text-slate-950 font-black text-[9px] uppercase">
                  Internal Only
                </span>
              </div>
              <p className="text-xs text-slate-400">Strictly separate from Student Platform</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Security Notice */}
        <div className="px-6 py-3 bg-amber-500/10 border-b border-amber-500/20 text-amber-200 text-xs flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            Access to Student CRM, Partner Dossiers & Diagnostic Pipeline requires verified credentials or an Admin Invitation.
          </span>
        </div>

        {/* Mode Toggle */}
        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-bold">
            <button
              type="button"
              id="tab-staff-login"
              onClick={() => {
                setAuthMode('login');
                setLoginError(null);
                setInviteError(null);
              }}
              className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                authMode === 'login'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Staff Login</span>
            </button>

            <button
              type="button"
              id="tab-admin-invite"
              onClick={() => {
                setAuthMode('invite');
                setLoginError(null);
                setInviteError(null);
              }}
              className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                authMode === 'invite'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              <span>Admin Invite Code</span>
            </button>
          </div>

          {/* Login Form */}
          {authMode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">
                  Select Staff Member / Role:
                </label>
                <div className="space-y-2">
                  {staffMembers.map((staff) => (
                    <label
                      key={staff.id}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedStaffId === staff.id
                          ? 'border-sky-500 bg-sky-950/40 text-white'
                          : 'border-slate-800 bg-slate-950 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="staffSelector"
                          value={staff.id}
                          checked={selectedStaffId === staff.id}
                          onChange={() => setSelectedStaffId(staff.id)}
                          className="text-sky-600 focus:ring-sky-500"
                        />
                        <div>
                          <div className="text-xs font-bold text-white">{staff.name}</div>
                          <div className="text-[10px] text-slate-400">{staff.email}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-black bg-slate-800 text-sky-300 border border-slate-700">
                        {staff.role}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                id="btn-confirm-staff-login"
                className="w-full py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <span>Authenticate & Open Staff Ops Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* Invite Code Redemption Form */
            <form onSubmit={handleInviteSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">
                  Admin Invite Code:
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={inviteCodeInput}
                    onChange={(e) => setInviteCodeInput(e.target.value.toUpperCase())}
                    placeholder="e.g. TOH-INV-LEAD-8841"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-amber-300 font-mono text-xs font-bold placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <p className="text-[10px] text-slate-500">
                  Try demo invite codes: <span className="font-mono text-amber-400 font-bold">TOH-INV-LEAD-8841</span> or <span className="font-mono text-amber-400 font-bold">TOH-INV-ADMIN-2026</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-300">Your Full Name:</label>
                  <input
                    type="text"
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                    placeholder="e.g. Victor Eze"
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-300">Official Staff Email:</label>
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="e.g. victor@tiri.io"
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {inviteError && (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{inviteError}</span>
                </div>
              )}

              {inviteSuccess && (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>{inviteSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                id="btn-redeem-invite-code"
                className="w-full py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <span>Redeem Invite & Join Operations Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <Building className="w-3.5 h-3.5 text-slate-500" />
            <span>TIRI Opportunity Hub Governance</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white underline underline-offset-2 font-medium"
          >
            Return to Student Portal
          </button>
        </div>

      </div>
    </div>
  );
};
