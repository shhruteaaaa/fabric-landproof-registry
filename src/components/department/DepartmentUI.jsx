import { DEED_BADGE_TONES, STATUS_TONES } from "../../data/departmentSampleData";

export function DeedBadge({ type }) {
  const cls = DEED_BADGE_TONES[type] || "bg-slate-100 text-slate-600 border-slate-300";
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${cls}`}>
      {type}
    </span>
  );
}

export function RegistryStatusBadge({ status }) {
  const cls = STATUS_TONES[status] || "bg-slate-100 text-slate-700";
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${cls}`}>
      {status}
    </span>
  );
}

export function formatDate(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
