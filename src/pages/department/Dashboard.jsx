import { useNavigate } from "react-router-dom";
import {
  FolderKanban, CalendarClock, Hourglass, ShieldCheck, AlertTriangle,
  ArrowRight, FilePlus, ListTodo, FolderSearch, Activity,
} from "lucide-react";
import { Card } from "../../components/UI";
import { DeedBadge, RegistryStatusBadge, formatDate } from "../../components/department/DepartmentUI";
import { REGISTRY_RECORDS, NEEDS_ATTENTION, RECENT_ACTIVITY, DASHBOARD_SUMMARY } from "../../data/departmentSampleData";

const SUMMARY_CARDS = [
  { key: "total", icon: FolderKanban, label: "Total Registry Records", sub: "All registered properties", tile: "bg-bhusetu-blue-50 text-bhusetu-blue-700", to: "/department/queue" },
  { key: "scheduled", icon: CalendarClock, label: "Scheduled", sub: "Upcoming registrations", tile: "bg-bhusetu-gold-50 text-bhusetu-gold-700", to: "/department/queue?status=Scheduled" },
  { key: "underReview", icon: Hourglass, label: "Under Review", sub: "Records requiring attention", tile: "bg-amber-50 text-amber-700", to: "/department/queue?status=Under Review" },
  { key: "verified", icon: ShieldCheck, label: "Verified", sub: "Digitally verified records", tile: "bg-bhusetu-green-50 text-bhusetu-green-700", to: "/department/records" },
  { key: "issues", icon: AlertTriangle, label: "Issues / Action Required", sub: "Records with document issues", tile: "bg-red-50 text-red-700", to: "/department/queue?status=Issues" },
];

const QUICK_ACTIONS = [
  { label: "Create New Registry", to: "/department/new-registry", icon: FilePlus },
  { label: "View Registry Queue", to: "/department/queue", icon: ListTodo },
  { label: "Open Registry Records", to: "/department/records", icon: FolderSearch },
];

export default function DepartmentDashboard() {
  const navigate = useNavigate();
  const activity = REGISTRY_RECORDS.slice(0, 8);

  return (
    <div className="p-8">
      <div className="flex items-start justify-between mb-6 pb-4 border-b border-bhusetu-navy-100">
        <div>
          <h1 className="text-2xl font-bold text-bhusetu-navy-900 font-heading">Registry Dashboard</h1>
          <p className="text-base text-slate-500 mt-1">Monitor registrations, verification status and registry activity.</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {SUMMARY_CARDS.map(({ key, icon: Icon, label, sub, tile, to }) => (
          <Card key={key} className="p-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${tile}`}>
              <Icon size={18} />
            </div>
            <p className="text-2xl font-bold text-bhusetu-navy-900 font-heading tabular-nums">{DASHBOARD_SUMMARY[key].toLocaleString("en-IN")}</p>
            <p className="text-sm font-semibold text-bhusetu-navy-800 mt-1">{label}</p>
            <p className="text-xs text-slate-500 mt-0.5 mb-2">{sub}</p>
            <button
              onClick={() => navigate(to)}
              className="text-xs font-semibold text-bhusetu-blue-700 hover:underline flex items-center gap-0.5"
            >
              View <ArrowRight size={11} />
            </button>
          </Card>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3 mb-8">
        {QUICK_ACTIONS.map(({ label, to, icon: Icon }) => (
          <button
            key={label}
            onClick={() => navigate(to)}
            className="flex items-center gap-2 px-4 py-2.5 bg-bhusetu-navy-900 hover:bg-bhusetu-navy-800 text-white text-sm font-semibold rounded-full transition-colors"
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Registry Activity table */}
        <div className="xl:col-span-2">
          <Card className="overflow-hidden">
            <div className="px-5 py-4 border-b border-bhusetu-navy-100 flex items-center justify-between">
              <h2 className="text-base font-bold text-bhusetu-navy-900">Registry Activity</h2>
              <button onClick={() => navigate("/department/records")} className="text-sm font-semibold text-bhusetu-blue-700 hover:underline flex items-center gap-1">
                View all <ArrowRight size={13} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-bhusetu-navy-100 bg-bhusetu-navy-50/50">
                    {["Property / Khasra No.", "Owner", "Location", "Deed Type", "Date", "Status", ""].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activity.map((r) => (
                    <tr key={r.khasra} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 font-mono text-sm font-semibold text-bhusetu-navy-900 whitespace-nowrap">{r.khasra}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 whitespace-nowrap">{r.owner}</td>
                      <td className="px-4 py-3 text-sm text-slate-500 whitespace-nowrap">{r.location}</td>
                      <td className="px-4 py-3"><DeedBadge type={r.deedType} /></td>
                      <td className="px-4 py-3 text-sm text-slate-500 whitespace-nowrap">{formatDate(r.lastUpdated)}</td>
                      <td className="px-4 py-3"><RegistryStatusBadge status={r.status} /></td>
                      <td className="px-4 py-3">
                        <button onClick={() => navigate(`/department/registry/${encodeURIComponent(r.khasra)}`)} className="text-xs font-semibold text-bhusetu-blue-700 hover:underline whitespace-nowrap">
                          View →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <div className="px-5 py-4 border-b border-bhusetu-navy-100">
              <h2 className="text-base font-bold text-bhusetu-navy-900 flex items-center gap-2">
                <AlertTriangle size={16} className="text-red-600" /> Needs Attention
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {NEEDS_ATTENTION.map((n) => (
                <div key={n.khasra} className="px-5 py-3.5">
                  <p className="text-sm font-semibold text-bhusetu-navy-900 font-mono mb-0.5">{n.khasra}</p>
                  <p className="text-sm text-slate-500 mb-2">{n.issue}</p>
                  <button onClick={() => navigate(`/department/registry/${encodeURIComponent(n.khasra)}`)} className="text-xs font-semibold text-red-700 hover:underline">
                    Review Record →
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="px-5 py-4 border-b border-bhusetu-navy-100">
              <h2 className="text-base font-bold text-bhusetu-navy-900 flex items-center gap-2">
                <Activity size={16} className="text-bhusetu-blue-700" /> Recent Activity
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {RECENT_ACTIVITY.map((a) => (
                <div key={a.text} className="px-5 py-3 flex items-center justify-between gap-3">
                  <p className="text-sm text-slate-600">{a.text}</p>
                  <span className="text-xs text-slate-400 flex-shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
