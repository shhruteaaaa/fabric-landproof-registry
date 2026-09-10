import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, User } from "lucide-react";
import { Card } from "../../components/UI";
import { DeedBadge, RegistryStatusBadge, formatDate } from "../../components/department/DepartmentUI";
import { REGISTRY_RECORDS, DISTRICTS, DEPARTMENT_DEED_TYPES } from "../../data/departmentSampleData";

const VERIFIED_RECORDS = REGISTRY_RECORDS.filter((r) => r.status === "Verified");

export default function DepartmentRecords() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("All Districts");
  const [deedType, setDeedType] = useState("All Deed Types");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERIFIED_RECORDS.filter((r) => {
      if (q && !(r.khasra.toLowerCase().includes(q) || r.owner.toLowerCase().includes(q) || r.location.toLowerCase().includes(q))) return false;
      if (district !== "All Districts" && r.district !== district) return false;
      if (deedType !== "All Deed Types" && r.deedType !== deedType) return false;
      return true;
    });
  }, [query, district, deedType]);

  return (
    <div className="p-8">
      <div className="mb-6 pb-4 border-b border-bhusetu-navy-100">
        <h1 className="text-2xl font-bold text-bhusetu-navy-900 font-heading">Registry Records</h1>
        <p className="text-base text-slate-500 mt-1">Search and browse verified, digitally proven registry records.</p>
      </div>

      <Card className="p-5 mb-6">
        <div className="relative mb-4">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Khasra number, owner name, or location…"
            className="w-full pl-11 pr-4 py-3.5 rounded-full border border-slate-300 text-sm text-bhusetu-navy-900 placeholder-slate-400 focus:outline-none focus:border-bhusetu-blue-500 focus:ring-1 focus:ring-bhusetu-blue-500/30"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-bhusetu-navy-900 bg-white focus:outline-none focus:border-bhusetu-blue-500">
            <option>All Districts</option>
            {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
          </select>
          <select value={deedType} onChange={(e) => setDeedType(e.target.value)} className="px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-bhusetu-navy-900 bg-white focus:outline-none focus:border-bhusetu-blue-500">
            <option>All Deed Types</option>
            {DEPARTMENT_DEED_TYPES.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
      </Card>

      <p className="text-sm text-slate-500 mb-4">{results.length} propert{results.length === 1 ? "y" : "ies"} found</p>

      {results.length === 0 ? (
        <Card className="p-10 text-center text-sm text-slate-400">No records match these filters. Try adjusting your search.</Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {results.map((r) => (
            <Card
              key={r.khasra}
              className="p-5 cursor-pointer hover:shadow-md hover:border-bhusetu-blue-200 transition-all"
              onClick={() => navigate(`/department/registry/${encodeURIComponent(r.khasra)}`)}
            >
              <div className="flex items-start justify-between mb-2.5">
                <span className="font-mono text-sm font-bold text-bhusetu-navy-900">{r.khasra}</span>
                <RegistryStatusBadge status={r.status} />
              </div>
              <p className="text-sm text-slate-600 flex items-center gap-1.5 mb-1.5">
                <MapPin size={13} className="text-slate-400" /> {r.location}
              </p>
              <p className="text-sm text-slate-600 flex items-center gap-1.5 mb-3">
                <User size={13} className="text-slate-400" /> {r.owner}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <DeedBadge type={r.deedType} />
                <span className="text-xs text-slate-400">{formatDate(r.registrationDate)}</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
