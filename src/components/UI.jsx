import { proofTypeColors } from "../data/mockData";

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}

export function StatCard({ label, value, sub, icon: Icon, accent = "cyan", trend }) {
  const accents = {
    cyan: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/20 text-cyan-400",
    violet: "from-violet-500/20 to-violet-500/5 border-violet-500/20 text-violet-400",
    emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 text-emerald-400",
    amber: "from-amber-500/20 to-amber-500/5 border-amber-500/20 text-amber-400",
  };
  const iconBg = {
    cyan: "bg-cyan-500/10 text-cyan-400",
    violet: "bg-violet-500/10 text-violet-400",
    emerald: "bg-emerald-500/10 text-emerald-400",
    amber: "bg-amber-500/10 text-amber-400",
  };
  return (
    <div className={`relative overflow-hidden rounded-xl border bg-gradient-to-br p-5 ${accents[accent]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-400 font-medium tracking-wide uppercase mb-1">{label}</p>
          <p className="text-3xl font-bold text-white tabular-nums">{value}</p>
          {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
          {trend && (
            <p className={`text-xs mt-2 font-medium ${trend.up ? "text-emerald-400" : "text-red-400"}`}>
              {trend.up ? "↑" : "↓"} {trend.label}
            </p>
          )}
        </div>
        <div className={`p-2.5 rounded-lg ${iconBg[accent]}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

export function ProofTypeBadge({ type }) {
  const cls = proofTypeColors[type] || "text-slate-400 bg-slate-400/10 border-slate-400/30";
  const labels = { SaleDeed: "Sale Deed", SurveyMap: "Survey Map", OwnershipCertificate: "Ownership Cert." };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${cls}`}>
      {labels[type] || type}
    </span>
  );
}

export function StatusBadge({ status }) {
  return status === "SUCCESS"
    ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20"><span className="w-1 h-1 rounded-full bg-emerald-400" />Success</span>
    : <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium text-red-400 bg-red-400/10 border border-red-400/20"><span className="w-1 h-1 rounded-full bg-red-400" />Failed</span>;
}

export function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-900 border border-slate-800 rounded-xl ${className}`}>
      {children}
    </div>
  );
}

export function Input({ label, id, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</label>}
      <input
        id={id}
        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-colors font-mono"
        {...props}
      />
    </div>
  );
}

export function Select({ label, id, children, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</label>}
      <select
        id={id}
        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-colors appearance-none"
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

export function Button({ children, variant = "primary", loading, ...props }) {
  const base = "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold shadow-lg shadow-cyan-500/20",
    secondary: "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700",
    danger: "bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20",
  };
  return (
    <button className={`${base} ${variants[variant]}`} disabled={loading} {...props}>
      {loading && <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />}
      {children}
    </button>
  );
}

export function HashDisplay({ hash }) {
  return (
    <span className="font-mono text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
      {hash?.length > 16 ? `${hash.slice(0, 8)}…${hash.slice(-6)}` : hash}
    </span>
  );
}

export function TxDisplay({ txid }) {
  return (
    <span className="font-mono text-[10px] text-slate-500" title={txid}>
      {txid?.slice(0, 12)}…{txid?.slice(-6)}
    </span>
  );
}
