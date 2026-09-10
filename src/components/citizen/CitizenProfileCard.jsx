import { UserCircle2, Phone, IdCard, LogOut, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function maskMobile(m) {
  if (!m || m.length < 10) return m || "—";
  return `${m.slice(0, 2)}XXXXX${m.slice(7)}`;
}

function maskAadhaar(a) {
  if (!a || a.length < 12) return "Not provided";
  return `XXXX XXXX ${a.slice(8)}`;
}

export default function CitizenProfileCard({ onClose }) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="w-80 max-w-[92vw] bg-white border border-bhusetu-navy-100 rounded-2xl shadow-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-bhusetu-navy-100 bg-bhusetu-navy-50">
        <h2 className="text-base font-bold text-bhusetu-navy-900">Your Profile</h2>
        <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:text-bhusetu-navy-700 hover:bg-white transition-colors">
          <X size={16} />
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex items-center gap-3">
          <UserCircle2 size={40} className="text-bhusetu-navy-300 flex-shrink-0" />
          <div className="min-w-0">
            <p className="text-base font-bold text-bhusetu-navy-900 truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 uppercase tracking-wide">Citizen</p>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-md bg-slate-50 border border-slate-100">
            <Phone size={14} className="text-bhusetu-blue-700 flex-shrink-0" />
            <div>
              <p className="text-[11px] text-slate-400 uppercase tracking-widest">Mobile Number</p>
              <p className="text-sm font-mono text-bhusetu-navy-900">+91 {maskMobile(user?.mobile)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-md bg-slate-50 border border-slate-100">
            <IdCard size={14} className="text-bhusetu-blue-700 flex-shrink-0" />
            <div>
              <p className="text-[11px] text-slate-400 uppercase tracking-widest">Aadhaar Number</p>
              <p className="text-sm font-mono text-bhusetu-navy-900">{maskAadhaar(user?.aadhaar)}</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-maroon-200 bg-maroon-50 text-maroon-700 text-sm font-semibold hover:bg-maroon-100 transition-colors"
        >
          <LogOut size={14} /> Logout
        </button>
      </div>
    </div>
  );
}
