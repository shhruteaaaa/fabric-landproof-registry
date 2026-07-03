import jsPDF from "jspdf";
import { useState } from "react";
import { ShieldCheck, ShieldX, Search, RefreshCcw } from "lucide-react";
import { PageHeader, Card, ProofTypeBadge } from "../components/UI";

function formatTime(value) {

  const d = new Date(value);

  if (isNaN(d.getTime())) {
    return value;
  }

  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

}
export default function VerifyProof({ proofs }) {
  const [landID, setLandID] = useState("");
  const [hash, setHash] = useState("");
  const [result, setResult] = useState(null); // null | { valid: bool, proof? }
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState("");
const handleFileUpload = async (e) => {
  const file = e.target.files[0];

  if (!file) return;

  setSelectedFile(file.name);

  const buffer = await file.arrayBuffer();

  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);

  const hashArray = Array.from(new Uint8Array(hashBuffer));

  const generatedHash = hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  setHash(generatedHash);
};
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
console.log("MATCH OBJECT:", JSON.stringify(match, null, 2));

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

const reset = () => {
  setResult(null);
  setLandID("");
  setHash("");
  setSelectedFile("");
};

const downloadCertificate = () => {

  if (!result?.valid || !result?.proof) return;

  const doc = new jsPDF();

  // ===== Header =====
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("LAND PROOF REGISTRY", 105, 20, { align: "center" });

  doc.setFontSize(15);
  doc.text("BLOCKCHAIN VERIFICATION CERTIFICATE", 105, 30, {
    align: "center",
  });

  doc.line(20, 36, 190, 36);

  // ===== VERIFIED =====
  doc.setFontSize(18);
  doc.setTextColor(0, 150, 0);
  doc.text("✔ VERIFIED", 105, 48, {
    align: "center",
  });

  doc.setTextColor(0, 0, 0);

  let y = 65;

  const row = (label, value) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, 20, y);

    doc.setFont("helvetica", "normal");
    doc.text(String(value), 80, y);

    y += 12;
  };

  row("Land ID", result.proof.landID);

  row("Proof Type", result.proof.proofType);

  row("Document Hash", result.proof.dataHash);

  row(
    "Timestamp",
formatTime(result.proof.timestamp)
  );

  row("Blockchain", "Hyperledger Fabric");

  row("Channel", "mychannel");

  row("Verification", "Successful");

  doc.line(20, y + 5, 190, y + 5);

  doc.setFontSize(11);

  doc.text(
    "This certificate confirms that the supplied document hash exists",
    20,
    y + 18
  );

  doc.text(
    "on the Hyperledger Fabric blockchain.",
    20,
    y + 26
  );

  doc.save(
    `Certificate_${result.proof.landID}.pdf`
  );

};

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
  <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
    Upload Document
  </label>

  <input
    type="file"
    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
    onChange={handleFileUpload}
    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100"
  />

  {selectedFile && (
    <p className="text-xs text-emerald-400">
      📄 {selectedFile}
    </p>
  )}
</div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">Document Hash</label>
              <input
                placeholder="e.g. HASH111"
                value={hash}
                readOnly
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
{
  label: "Submitted By",
  value: result.proof.submittedBy
    ? result.proof.submittedBy.split("::").pop()
    : "N/A",
},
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
              <button
  onClick={downloadCertificate}
  className="w-full mb-3 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-lg font-semibold transition"
>
  Download Certificate PDF
</button>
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
