import { useState } from "react";
import { ShieldCheck, ShieldX, Search, RefreshCcw } from "lucide-react";
import { PageHeader, Card, ProofTypeBadge } from "../components/UI";

function formatTime(iso) {
  return new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function VerifyProof({ proofs }) {
  const [landID, setLandID] = useState("");
  const [hash, setHash] = useState("");
  const [result, setResult] = useState(null); // null | { valid: bool, proof? }
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {

  if (!landID.trim() || !hash.trim()) return;

  setLoading(true);
  setResult(null);

  try {

    const response = await fetch(
      `http://localhost:5000/api/history/${landID.trim()}`
    );

    const data = await response.json();
    console.log("BLOCKCHAIN DATA:", data);

const match = data.find(
  (proof) => proof.dataHash === hash.trim()
);

console.log("SEARCH HASH:", hash.trim());
console.log("MATCH FOUND:", match);

    if (match) {

      setResult({
        valid: true,
        proof: {
          landID: landID,
          proofType: match.proofType,
          dataHash: match.dataHash,
          submittedBy: match.submittedBy,
          timestamp: match.timestamp,
          blockNumber: "Blockchain"
        }
      });

    } else {

      setResult({
        valid: false,
        proof: null
      });

    }

  } catch (err) {

    console.error(err);

    setResult({
      valid: false,
      proof: null
    });

  } finally {

    setLoading(false);

  }
};

  const reset = () => { setResult(null); setLandID(""); setHash(""); };

  return (
    <div className="p-8">
      <PageHeader title="Verify Proof" subtitle="Check whether a document hash matches an on-chain record" />

      <div className="max-w-lg mx-auto space-y-5">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6 pb-5 border-b border-slate-800">
            <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/20">
              <ShieldCheck size={18} className="text-violet-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">Proof Verification</p>
              <p className="text-xs text-slate-500">Invokes <code className="font-mono text-slate-400">VerifyProof(landID, dataHash)</code></p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">Land ID</label>
              <input
                placeholder="e.g. LAND100"
                value={landID}
                onChange={(e) => setLandID(e.target.value.toUpperCase())}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 transition-colors font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">Document Hash</label>
              <input
                placeholder="e.g. HASH111"
                value={hash}
                onChange={(e) => setHash(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 transition-colors font-mono"
              />
            </div>

            <button
              onClick={handleVerify}
              disabled={loading || !landID.trim() || !hash.trim()}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-lg transition-all"
            >
              {loading ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Querying Ledger…</>
              ) : (
                <><Search size={15} />Verify on Fabric</>
              )}
            </button>
          </div>
        </Card>

        {/* Hint */}
        {!result && !loading && (
          <Card className="p-4">
            <p className="text-xs text-slate-500 font-medium mb-2">Quick test values</p>
            <div className="space-y-1">
              {[["LAND100", "HASH111"], ["LAND100", "HASH222"], ["LAND100", "HASH999"]].map(([l, h]) => (
                <button key={h} onClick={() => { setLandID(l); setHash(h); }} className="w-full text-left flex gap-3 px-3 py-1.5 rounded hover:bg-slate-800 transition-colors text-xs font-mono">
                  <span className="text-cyan-400">{l}</span>
                  <span className="text-slate-500">/</span>
                  <span className="text-slate-400">{h}</span>
                  <span className="ml-auto text-slate-600">{["HASH111","HASH222"].includes(h) ? "✓ valid" : "✗ invalid"}</span>
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* Result */}
        {result && (
          <Card className={`overflow-hidden border-2 ${result.valid ? "border-emerald-500/30" : "border-red-500/30"}`}>
            <div className={`px-6 py-5 flex items-center gap-4 ${result.valid ? "bg-emerald-500/5" : "bg-red-500/5"}`}>
              <div className={`p-3 rounded-full ${result.valid ? "bg-emerald-500/15" : "bg-red-500/15"}`}>
                {result.valid
                  ? <ShieldCheck size={28} className="text-emerald-400" />
                  : <ShieldX size={28} className="text-red-400" />}
              </div>
              <div>
                <p className={`text-lg font-bold ${result.valid ? "text-emerald-400" : "text-red-400"}`}>
                  {result.valid ? "Proof Valid" : "Proof Invalid"}
                </p>
                <p className="text-sm text-slate-400">
                  {result.valid
                    ? "This hash matches an on-chain record for the given Land ID."
                    : "No matching proof found on the ledger for this Land ID and hash."}
                </p>
              </div>
            </div>

            {result.valid && result.proof && (
              <div className="px-6 py-4 space-y-2.5 border-t border-slate-800">
                {[
                  { label: "Land ID", value: result.proof.landID },
                  { label: "Proof Type", value: null, node: <ProofTypeBadge type={result.proof.proofType} /> },
                  { label: "Data Hash", value: result.proof.dataHash },
                  { label: "Submitted By", value: result.proof.submittedBy.split("::")[1] },
                  { label: "Block #", value: result.proof.blockNumber },
                  { label: "Timestamp", value: formatTime(result.proof.timestamp) },
                ].map(({ label, value, node }) => (
                  <div key={label} className="flex justify-between items-center gap-4">
                    <span className="text-xs text-slate-500">{label}</span>
                    {node || <span className="text-xs text-slate-200 font-mono text-right">{value}</span>}
                  </div>
                ))}
              </div>
            )}

            <div className="px-6 py-3 border-t border-slate-800">
              <button onClick={reset} className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors">
                <RefreshCcw size={12} /> Verify another
              </button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
