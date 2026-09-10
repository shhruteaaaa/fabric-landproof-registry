import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageHeader, Card } from "../../components/UI";
import { DeedBadge, RegistryStatusBadge, formatDate } from "../../components/department/DepartmentUI";
import { REGISTRY_RECORDS } from "../../data/departmentSampleData";

const TABS = ["All", "Scheduled", "Submitted", "Under Review", "Verified", "Issues"];

export default function DepartmentQueue() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = TABS.includes(searchParams.get("status")) ? searchParams.get("status") : "All";
  const [tab, setTab] = useState(initialTab);

  const filtered = REGISTRY_RECORDS.filter((r) => {
    if (tab === "All") return true;
    if (tab === "Issues") return r.status === "Document Issue";
    return r.status === tab;
  });

  return (
    <div className="p-8">
      <PageHeader title="Registry Queue" subtitle="Track scheduled registrations and records currently moving through the registry" />

      <div className="flex flex-wrap gap-2 mb-5">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              tab === t ? "bg-bhusetu-navy-900 text-white" : "bg-white border border-slate-300 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {t}
            <span className={`ml-1.5 ${tab === t ? "text-bhusetu-navy-300" : "text-slate-400"}`}>
              ({t === "All" ? REGISTRY_RECORDS.length : t === "Issues" ? REGISTRY_RECORDS.filter((r) => r.status === "Document Issue").length : REGISTRY_RECORDS.filter((r) => r.status === t).length})
            </span>
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-bhusetu-navy-100 bg-bhusetu-navy-50/50">
                {["Property ID", "Location", "Owner", "Deed Type", "Registration Date", "Status", "Last Updated", ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="px-5 py-10 text-center text-sm text-slate-400">No records in this status.</td></tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.khasra} onClick={() => navigate(`/department/registry/${encodeURIComponent(r.khasra)}`)} className="hover:bg-slate-50 transition-colors cursor-pointer">
                    <td className="px-4 py-3.5 font-mono text-sm font-semibold text-bhusetu-navy-900 whitespace-nowrap">{r.khasra}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">{r.location}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-700 whitespace-nowrap">{r.owner}</td>
                    <td className="px-4 py-3.5"><DeedBadge type={r.deedType} /></td>
                    <td className="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">{formatDate(r.registrationDate)}</td>
                    <td className="px-4 py-3.5"><RegistryStatusBadge status={r.status} /></td>
                    <td className="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">{formatDate(r.lastUpdated)}</td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs font-semibold text-bhusetu-blue-700 whitespace-nowrap">View →</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-bhusetu-navy-100">
          <p className="text-sm text-slate-500">{filtered.length} record{filtered.length !== 1 ? "s" : ""} shown</p>
        </div>
      </Card>
    </div>
  );
}
