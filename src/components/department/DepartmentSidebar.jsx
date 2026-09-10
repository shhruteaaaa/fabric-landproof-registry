import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, FilePlus, ListTodo, FolderSearch, HelpCircle,
  UserCircle2, LogOut, Wallet, ChevronDown, AlertCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import bhusetuMark from "../../assets/bhusetu-mark.png";

const REGISTRY_ITEMS = [
  { to: "/department/dashboard", label: "Dashboard", icon: LayoutDashboard, tile: "bg-bhusetu-blue-50 text-bhusetu-blue-700" },
  { to: "/department/new-registry", label: "New Registry", icon: FilePlus, tile: "bg-orange-100 text-orange-600" },
  { to: "/department/queue", label: "Registry Queue", icon: ListTodo, tile: "bg-bhusetu-gold-50 text-bhusetu-gold-700" },
  { to: "/department/records", label: "Registry Records", icon: FolderSearch, tile: "bg-pink-100 text-pink-600" },
];

const SYSTEM_ITEMS = [
  { to: "/department/help", label: "Help / Support", icon: HelpCircle, tile: "bg-slate-100 text-slate-600" },
];

function ProfileMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [walletAddress, setWalletAddress] = useState(null);
  const [walletError, setWalletError] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const connectWallet = async () => {
    setWalletError("");
    if (!window.ethereum) {
      setWalletError("MetaMask not detected. Please install the MetaMask browser extension.");
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setWalletAddress(accounts[0]);
    } catch (err) {
      setWalletError("Connection request was rejected.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/department/login");
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
      >
        <UserCircle2 size={28} className="text-bhusetu-navy-400 flex-shrink-0" />
        <div className="flex-1 min-w-0 text-left">
          <p className="text-sm font-semibold text-bhusetu-navy-900 truncate">{user?.name}</p>
          <p className="text-xs text-slate-400">Department Official</p>
        </div>
        <ChevronDown size={14} className={`text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-bhusetu-navy-100 rounded-xl shadow-xl overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-sm font-semibold text-bhusetu-navy-900">{user?.name}</p>
            <p className="text-xs text-slate-400 font-mono">{user?.mobile} · Department Official</p>
          </div>

          <div className="p-3 border-b border-slate-100">
            {walletAddress ? (
              <div className="flex items-center gap-2 px-3 py-2 bg-bhusetu-green-50 border border-bhusetu-green-200 rounded-md">
                <span className="w-1.5 h-1.5 rounded-full bg-bhusetu-green-500 flex-shrink-0" />
                <span className="text-bhusetu-green-800 text-sm font-mono truncate flex-1">
                  {walletAddress.slice(0, 6)}…{walletAddress.slice(-4)}
                </span>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-bhusetu-navy-900 hover:bg-bhusetu-navy-800 text-white text-sm font-semibold transition-colors"
              >
                <Wallet size={13} /> Connect Meta Wallet
              </button>
            )}
            {walletError && (
              <p className="text-xs text-maroon-600 mt-1.5 flex items-start gap-1">
                <AlertCircle size={12} className="flex-shrink-0 mt-0.5" /> {walletError}
              </p>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm font-medium text-maroon-600 hover:bg-maroon-50 transition-colors"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      )}
    </div>
  );
}

function NavGroup({ heading, items }) {
  return (
    <div className="mb-5">
      <p className="text-xs text-slate-400 uppercase tracking-widest px-3 mb-2 font-semibold">{heading}</p>
      <div className="space-y-0.5">
        {items.map(({ to, label, icon: Icon, tile }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive ? "bg-bhusetu-blue-50 text-bhusetu-navy-900" : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${tile}`}>
              <Icon size={16} />
            </div>
            <span className="flex-1 text-left">{label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default function DepartmentSidebar() {
  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-bhusetu-navy-100 flex flex-col h-full">
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-bhusetu-navy-100">
        <div className="w-9 h-9 rounded-lg bg-white border border-bhusetu-navy-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
          <img src={bhusetuMark} alt="BhuSetu" className="w-[85%] h-[85%] object-contain" />
        </div>
        <div>
          <p className="text-base font-bold text-bhusetu-navy-900 leading-tight font-heading">BhuSetu</p>
          <p className="text-xs text-slate-400 uppercase tracking-wide">Department Portal</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 overflow-y-auto">
        <NavGroup heading="Registry" items={REGISTRY_ITEMS} />
        <NavGroup heading="System" items={SYSTEM_ITEMS} />
      </nav>

      <div className="p-3 border-t border-bhusetu-navy-100">
        <ProfileMenu />
      </div>
    </aside>
  );
}
