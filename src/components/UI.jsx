import { proofTypeColors } from "../data/mockData";

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex items-start justify-between mb-6 pb-4 border-b border-slate-200">
      <div>
        <h1 className="text-[22px] font-bold text-navy-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}

export function StatCard({ label, value, sub, icon: Icon, accent = "navy", trend }) {
  const accents = {
    navy: "border-l-navy-700 text-navy-700",
    maroon: "border-l-maroon-600 text-maroon-600",
    gold: "border-l-gold-500 text-gold-600",
    emerald: "border-l-emerald-600 text-emerald-600",
    amber: "border-l-amber-500 text-amber-600",
  };
  const iconBg = {
    navy: "bg-navy-50 text-navy-700",
    maroon: "bg-maroon-50 text-maroon-600",
    gold: "bg-gold-50 text-gold-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };
  return (
    <div className={`relative overflow-hidden rounded-md border border-slate-200 border-l-4 bg-white p-5 shadow-card ${accents[accent]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-slate-500 font-semibold tracking-wide uppercase mb-1">{label}</p>
          <p className="text-3xl font-bold text-navy-900 tabular-nums font-heading">{value}</p>
          {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
          {trend && (
            <p className={`text-xs mt-2 font-medium ${trend.up ? "text-emerald-700" : "text-maroon-600"}`}>
              {trend.up ? "↑" : "↓"} {trend.label}
            </p>
          )}
        </div>
        <div className={`p-2.5 rounded-md ${iconBg[accent]}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

const DEED_LABELS = {
  SaleDeed: "Sale Deed",
  OwnershipDeed: "Ownership Deed",
  WillInheritanceDeed: "Will & Inheritance",
  GiftDeed: "Gift Deed",
  ExchangeDeed: "Exchange Deed",
};

export function ProofTypeBadge({ type }) {
  const cls = proofTypeColors[type] || "text-slate-600 bg-slate-100 border-slate-300";
  const labels = DEED_LABELS;
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${cls}`}>
      {labels[type] || type}
    </span>
  );
}

export function StatusBadge({ status }) {
  return status === "SUCCESS"
    ? <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200"><span className="w-1 h-1 rounded-full bg-emerald-600" />Success</span>
    : <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-maroon-700 bg-maroon-50 border border-maroon-200"><span className="w-1 h-1 rounded-full bg-maroon-600" />Failed</span>;
}

export function PillBadge({ children, tone = "success" }) {
  const tones = {
    success: "bg-emerald-100 text-emerald-800",
    pending: "bg-amber-100 text-amber-800",
    neutral: "bg-gold-100 text-gold-800",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Card({ children, className = "", ...props }) {
  return (
    <div className={`bg-white border border-slate-100 rounded-2xl shadow-card ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Input({ label, id, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">{label}</label>}
      <input
        id={id}
        className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:border-navy-600 focus:ring-1 focus:ring-navy-500/30 transition-colors font-mono"
        {...props}
      />
    </div>
  );
}

export function Select({ label, id, children, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">{label}</label>}
      <select
        id={id}
        className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-navy-600 focus:ring-1 focus:ring-navy-500/30 transition-colors appearance-none"
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

export function Button({ children, variant = "primary", loading, ...props }) {
  const base = "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-brand-500 hover:bg-brand-600 text-white shadow-sm rounded-full",
    secondary: "bg-white hover:bg-slate-50 text-navy-800 border border-slate-300",
    danger: "bg-maroon-50 hover:bg-maroon-100 text-maroon-700 border border-maroon-200",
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
    <span className="font-mono text-xs text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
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
