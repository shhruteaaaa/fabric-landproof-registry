import { useState } from "react";
import { ScrollText, User, Filter } from "lucide-react";
import { PageHeader, Card, StatusBadge } from "../components/UI";
import { actionColors } from "../data/mockData";

function formatTime(iso) {
  return new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function parseIdentity(actor) {
  const msp = actor.split("::")[0] || actor;
  const cn = actor.includes("CN=") ? actor.split("CN=")[1]?.split(",")[0] : actor;
  const ou = actor.includes("OU=") ? actor.split("OU=")[1]?.split(",")[0] : "client";
  return { msp, cn, ou };
}

export default function AuditTrail({ proofs }) {
  const [filter, setFilter] = useState("all");
  const [identityFilter, setIdentityFilter] = useState("all");
const [landID, setLandID] = useState("");
const [auditData, setAuditData] = useState([]);
const loadAuditTrail = async () => {

  if (!landID.trim()) return;

  try {

    const response = await fetch(
      `http://localhost:5000/api/history/${landID.trim()}`
    );

    const data = await response.json();

    const formatted = data.map((proof, index) => ({
      id: index,
      timestamp: proof.timestamp,
      actor: proof.submittedBy,
      action: proof.proofType,
      landID: landID,
      hash: proof.dataHash,
      status: "SUCCESS"
    }));

    setAuditData(formatted);

  } catch (err) {

    console.error(err);
    alert("Failed to load audit trail");

  }
};
  const uniqueIdentities = [...new Set(auditData.map((l) => l.actor))];
  const uniqueActions = [...new Set(auditData.map((l) => l.action))];

  const filtered = auditData.filter((log) => {
    const matchAction = filter === "all" || log.action === filter;
    const matchIdent = identityFilter === "all" || log.actor === identityFilter;
    return matchAction && matchIdent;
  });

  // Identity summary
  const identitySummary = uniqueIdentities.map((actor) => {
    const logs = auditData.filter((l) => l.actor === actor);
    const { msp, cn, ou } = parseIdentity(actor);
    return { actor, msp, cn, ou, count: logs.length, success: logs.filter((l) => l.status === "SUCCESS").length };
  });

  return (
    <div className="p-8">
      <PageHeader title="Audit Trail" subtitle="Complete immutable log of all Fabric identities and chaincode invocations" />
<div className="mb-6 flex gap-3">
  <input
    value={landID}
    onChange={(e) => setLandID(e.target.value.toUpperCase())}
    placeholder="Enter Land ID (e.g. LAND888)"
    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-100"
  />

  <button
    onClick={loadAuditTrail}
    className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg font-semibold"
  >
    Load Audit Trail
  </button>
</div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        {/* Identity Cards */}
        <div className="xl:col-span-1">
          <Card>
            <div className="px-5 py-4 border-b border-slate-800 flex items-center gap-2">
              <User size={14} className="text-cyan-400" />
              <h2 className="text-sm font-semibold text-slate-200">Fabric Identities</h2>
            </div>
            <div className="divide-y divide-slate-800/50">
              {identitySummary.map(({ actor, msp, cn, ou, count, success }) => (
                <button
                  key={actor}
                  onClick={() => setIdentityFilter((prev) => prev === actor ? "all" : actor)}
                  className={`w-full px-5 py-3.5 text-left hover:bg-slate-800/40 transition-colors ${identityFilter === actor ? "bg-slate-800/50 border-l-2 border-cyan-500" : ""}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-200 font-mono truncate">{cn}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{msp} · OU={ou}</p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="text-sm font-bold text-white">{count}</p>
                      <p className="text-[10px] text-emerald-400">{success} ok</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Activity Log */}
        <div className="xl:col-span-2">
          <Card>
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <ScrollText size={14} className="text-violet-400" />
                <h2 className="text-sm font-semibold text-slate-200">Activity Log</h2>
                <span className="text-xs text-slate-500">{filtered.length} entries</span>
              </div>
              <div className="flex items-center gap-2">
                <Filter size={12} className="text-slate-500" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-md px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-violet-500 appearance-none"
                >
                  <option value="all">All Actions</option>
                  {uniqueActions.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/60">
                    {["Timestamp", "Identity", "Action", "Land ID", "Hash", "Status"].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {filtered.length === 0 ? (
                    <tr><td colSpan={6} className="px-5 py-8 text-center text-xs text-slate-500">No activity matches current filters.</td></tr>
                  ) : (
                    filtered.map((log) => {
                      const { cn } = parseIdentity(log.actor);
                      const actColor = actionColors[log.action] || "text-slate-400 bg-slate-400/10";
                      return (
                        <tr key={log.id} className="hover:bg-slate-800/20 transition-colors">
                          <td className="px-4 py-3 text-xs text-slate-400 font-mono whitespace-nowrap">{formatTime(log.timestamp)}</td>
                          <td className="px-4 py-3">
                            <div>
                              <p className="text-xs font-mono text-slate-300">{cn}</p>
                              <p className="text-[10px] text-slate-600">{log.actor.split("::")[0]}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex px-2 py-0.5 rounded text-xs font-mono font-medium ${actColor}`}>{log.action}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="font-mono text-xs text-cyan-400">{log.landID}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="font-mono text-xs text-slate-400">{log.hash === "—" ? <span className="text-slate-600">—</span> : log.hash}</span>
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={log.status} />
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 border-t border-slate-800">
              <p className="text-[10px] text-slate-600 font-mono">Records sourced from Fabric peer event service — immutable, append-only ledger</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Events", value: auditData.length, color: "text-white" },
{ label: "Successful", value: auditData.filter(l => l.status === "SUCCESS").length, color: "text-emerald-400" },
{ label: "Failed", value: auditData.filter(l => l.status === "FAILED").length, color: "text-red-400" },
{ label: "Unique Identities", value: uniqueIdentities.length, color: "text-cyan-400" },
        ].map(({ label, value, color }) => (
          <Card key={label} className="p-4">
            <p className="text-xs text-slate-500 mb-1">{label}</p>
            <p className={`text-2xl font-bold tabular-nums ${color}`}>{value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
