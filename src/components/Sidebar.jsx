import { Shield, LayoutDashboard, FilePlus, CheckCircle, Clock, ScrollText, Sun, Moon, ChevronRight } from "lucide-react";
import WalletConnect from "./WalletConnect";
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "store", label: "Store Proof", icon: FilePlus },
  { id: "verify", label: "Verify Proof", icon: CheckCircle },
  { id: "history", label: "Proof History", icon: Clock },
  { id: "audit", label: "Audit Trail", icon: ScrollText },
];

export default function Sidebar({ activePage, setActivePage, darkMode, setDarkMode }) {
  return (
    <aside className="w-64 flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col h-screen">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
            <Shield size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white tracking-wide leading-tight">LandProof</p>
            <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Registry · Fabric</p>
          </div>
        </div>
      </div>

      {/* Network Badge */}
      <div className="mx-4 mt-4 px-3 py-2 bg-slate-800/60 rounded-lg border border-slate-700/50">
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-1">Network</p>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-slate-300 font-mono">landchannel</span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-[10px] text-slate-500">Block #14823</span>
          <span className="text-[10px] text-slate-500">4 peers</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] text-slate-600 uppercase tracking-widest px-2 mb-2 font-mono">Navigation</p>
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activePage === id;
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
                ${isActive
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 border border-transparent"
                }`}
            >
              <Icon size={16} className={isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-slate-300"} />
              <span className="flex-1 text-left">{label}</span>
              {isActive && <ChevronRight size={12} className="text-cyan-500/60" />}
            </button>
          );
        })}
      </nav>
<div className="p-4 border-t border-slate-800">
  <WalletConnect />
</div>
      {/* Footer */}
      <div className="px-4 py-4 border-t border-slate-800 space-y-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
        >
          {darkMode ? <Sun size={14} /> : <Moon size={14} />}
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>
        <div className="px-3">
          <p className="text-[10px] text-slate-600 font-mono">Chaincode v2.1.0</p>
          <p className="text-[10px] text-slate-700 font-mono">Hyperledger Fabric 2.5</p>
        </div>
      </div>
    </aside>
  );
}
