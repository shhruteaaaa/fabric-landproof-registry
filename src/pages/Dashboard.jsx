import { useState, useEffect } from "react";
import { Map, FileText, ShieldCheck, AlertCircle, Activity } from "lucide-react";
import { StatCard, Card, PageHeader, ProofTypeBadge, HashDisplay } from "../components/UI";
function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function Dashboard({ proofs, stats }) {

  const [status, setStatus] = useState(null);

const recent = proofs.slice(0, 5);
useEffect(() => {

  const loadStatus = async () => {

    try {

      const response = await fetch("http://localhost:5000/api/status");

      const data = await response.json();

      setStatus(data);

    } catch {

      setStatus({
        docker: false,
        fabric: false,
        backend: false,
        channel: "N/A",
        chaincode: "N/A"
      });

    }

  };

  loadStatus();

  const timer = setInterval(loadStatus, 5000);

  return () => clearInterval(timer);

}, []);
  return (
    <div className="p-8">
      <PageHeader
        title="Land Registry Dashboard"
        subtitle="Hyperledger Fabric · landchannel · Block #14823"
      >
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 font-medium">Network Healthy</span>
        </div>
      </PageHeader>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Land IDs" value={stats.totalLands} sub="Registered parcels" icon={Map} accent="cyan" trend={{ up: true, label: "2 this month" }} />
        <StatCard label="Total Proofs" value={stats.totalProofs} sub="On-chain records" icon={FileText} accent="violet" trend={{ up: true, label: "3 this week" }} />
        <StatCard label="Verified Documents" value={stats.totalVerified} sub="Hash-confirmed" icon={ShieldCheck} accent="emerald" />
        <StatCard label="Pending Review" value={stats.pendingReview} sub="Awaiting verification" icon={AlertCircle} accent="amber" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="xl:col-span-2">
          <Card>
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity size={15} className="text-cyan-400" />
                <h2 className="text-sm font-semibold text-slate-200">Recent Activity</h2>
              </div>
              <span className="text-xs text-slate-500">{recent.length} records</span>
            </div>
            <div className="divide-y divide-slate-800/60">
              {recent.map((proof) => (
                <div key={proof.id} className="px-5 py-3.5 flex items-center gap-4 hover:bg-slate-800/30 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                    <FileText size={14} className="text-slate-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-medium text-slate-200">{proof.landID}</span>
                      <ProofTypeBadge type={proof.proofType} />
                    </div>
                    <div className="flex items-center gap-2">
                      <HashDisplay hash={proof.dataHash} />
                      <span className="text-slate-600">·</span>
                      <span className="text-xs text-slate-500 font-mono">Block #{proof.blockNumber}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-slate-400">{formatTime(proof.timestamp)}</p>
                    <p className={`text-xs mt-0.5 ${proof.verified ? "text-emerald-400" : "text-amber-400"}`}>
                      {proof.verified ? "✓ Verified" : "⚠ Unverified"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Network Info */}
        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="text-sm font-semibold text-slate-200 mb-4">Network Status</h2>
            <div className="space-y-3">
		{[
  {
    label: "Docker",
    value: status?.docker ? "🟢 Running" : "🔴 Offline",
    mono: false,
  },
  {
    label: "Fabric",
    value: status?.fabric ? "🟢 Connected" : "🔴 Offline",
    mono: false,
  },
  {
    label: "Backend",
    value: status?.backend ? "🟢 Online" : "🔴 Offline",
    mono: false,
  },
  {
    label: "Channel",
    value: status?.channel || "N/A",
    mono: true,
  },
  {
    label: "Chaincode",
    value: status?.chaincode || "N/A",
    mono: true,
  },
  {
    label: "Consensus",
    value: "RAFT",
    mono: false,
  },
		].map(({ label, value, mono }) => (
                <div key={label} className="flex items-center justify-between py-1.5 border-b border-slate-800/60 last:border-0">
                  <span className="text-xs text-slate-500">{label}</span>
                  <span className={`text-xs text-slate-300 ${mono ? "font-mono" : "font-medium"}`}>{value}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold text-slate-200 mb-3">Proof Breakdown</h2>
            <div className="space-y-2.5">
              {[
                { type: "SaleDeed", count: 2, color: "bg-violet-500" },
                { type: "SurveyMap", count: 2, color: "bg-cyan-500" },
                { type: "OwnershipCert.", count: 1, color: "bg-emerald-500" },
              ].map(({ type, count, color }) => (
                <div key={type} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>{type}</span>
                    <span>{count}</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${color} rounded-full`} style={{ width: `${(count / stats.totalProofs) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
