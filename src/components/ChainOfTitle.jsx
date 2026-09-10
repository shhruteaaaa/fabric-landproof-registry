import { useEffect, useState } from "react";
import { ScrollText, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ProofTypeBadge } from "./UI";

function formatDate(value) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default function ChainOfTitle({ landID }) {
  const { user } = useAuth();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!landID || !user?.token) return;
    setLoading(true);
    setError("");
    fetch(`http://localhost:5050/api/requests?landID=${encodeURIComponent(landID)}`, {
      headers: { Authorization: `Bearer ${user.token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) {
          setError(data.error || "Could not load chain of title.");
          setEntries([]);
          return;
        }
        const sorted = [...data.requests].sort(
          (a, b) => new Date(a.registrationDate || a.createdAt) - new Date(b.registrationDate || b.createdAt)
        );
        setEntries(sorted);
      })
      .catch(() => setError("Could not load chain of title."))
      .finally(() => setLoading(false));
  }, [landID, user]);

  if (loading) return <p className="text-xs text-slate-400 py-4">Loading chain of title…</p>;
  if (error) return <p className="text-xs text-maroon-600 py-4">{error}</p>;
  if (entries.length === 0) return <p className="text-xs text-slate-400 py-4">No history recorded for this property yet.</p>;

  return (
    <div className="space-y-0">
      <div className="flex items-center gap-2 mb-3">
        <ScrollText size={13} className="text-navy-700" />
        <p className="text-xs font-semibold text-navy-900 uppercase tracking-wide">Chain of Title · {entries.length} entr{entries.length !== 1 ? "ies" : "y"}</p>
      </div>
      <div className="relative pl-5 space-y-4 border-l-2 border-slate-100">
        {entries.map((e, i) => (
          <div key={e.referenceNo} className="relative">
            <span className={`absolute -left-[25px] top-0.5 w-3 h-3 rounded-full border-2 border-white ${i === entries.length - 1 ? "bg-brand-500" : "bg-navy-300"}`} />
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-mono text-slate-500">{formatDate(e.registrationDate || e.createdAt)}</span>
              <ProofTypeBadge type={e.deedType} />
              {i === entries.length - 1 && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">Current</span>
              )}
            </div>
            <p className="text-xs text-slate-600 flex items-center gap-1.5">
              <User size={11} className="text-slate-400" />
              Registered by <span className="font-medium text-navy-800">{e.registeredBy?.name || "Unknown"}</span>
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">Owner on record: {e.owner?.name || "Unknown"} · Status: {e.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
