import { useState } from "react";
import { FilePlus, Upload, CheckCircle2, Hash, MapPin, Tag } from "lucide-react";
import { PageHeader, Card, Input, Select, Button } from "../components/UI";

function generateTxID() {
  return Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
}

export default function StoreProof({ addProof }) {
  const [form, setForm] = useState({ landID: "", proofType: "SaleDeed", dataHash: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.landID.trim()) e.landID = "Land ID is required";
    else if (!/^LAND\d+$/i.test(form.landID.trim())) e.landID = 'Format: LAND followed by digits (e.g. LAND100)';
    if (!form.dataHash.trim()) e.dataHash = "Document hash is required";
    else if (form.dataHash.trim().length < 4) e.dataHash = "Hash appears too short";
    return e;
  };
const handleFileUpload = async (e) => {

  const file = e.target.files[0];

  if (!file) return;

  const buffer = await file.arrayBuffer();

  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);

  const hashArray = Array.from(new Uint8Array(hashBuffer));

  const hash = hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  setForm((prev) => ({
    ...prev,
    dataHash: hash,
  }));
};
const handleSubmit = async () => {
  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setErrors({});

  try {
    setLoading(true);
const response = await fetch("http://localhost:5000/api/store", {      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        landID: form.landID.toUpperCase().trim(),
        dataHash: form.dataHash.trim(),
        proofType: form.proofType,
      }),
    });

    const result = await response.json();

    console.log(result);

    if (!response.ok) {
      throw new Error(result.error || "Store failed");
    }

    setSuccess({
      landID: form.landID,
      dataHash: form.dataHash,
      proofType: form.proofType,
      timestamp: new Date().toISOString(),
      txID: "Stored on Fabric",
      blockNumber: "Blockchain",
    });

    setForm({
      landID: "",
      dataHash: "",
      proofType: "SaleDeed",
    });

  } catch (err) {
    console.error(err);
    alert("Store failed");
  } finally {
    setLoading(false);
  }
};

  const reset = () => setSuccess(null);

  if (success) {
    return (
      <div className="p-8">
        <PageHeader title="Store Proof" subtitle="Submit a new proof record to the blockchain" />
        <div className="max-w-lg mx-auto">
          <Card className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 size={32} className="text-emerald-400" />
            </div>
            <h2 className="text-lg font-bold text-white mb-1">Proof Stored Successfully</h2>
            <p className="text-sm text-slate-400 mb-6">Your document hash has been committed to the Fabric ledger.</p>

            <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-4 text-left space-y-3 mb-6">
              {[
                { label: "Land ID", value: success.landID },
                { label: "Proof Type", value: success.proofType },
                { label: "Data Hash", value: success.dataHash },
                { label: "Block Number", value: `#${success.blockNumber}` },
                { label: "Transaction ID", value: `${success.txID.slice(0, 16)}…` },
                { label: "Timestamp", value: new Date(success.timestamp).toLocaleString("en-IN") },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-4">
                  <span className="text-xs text-slate-500">{label}</span>
                  <span className="text-xs text-slate-200 font-mono text-right break-all">{value}</span>
                </div>
              ))}
            </div>
            <Button onClick={reset} variant="secondary" className="w-full">Submit Another Proof</Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <PageHeader title="Store Proof" subtitle="Submit a new document hash to the Hyperledger Fabric ledger" />
      <div className="max-w-lg mx-auto">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6 pb-5 border-b border-slate-800">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
              <FilePlus size={18} className="text-cyan-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">New Proof Submission</p>
              <p className="text-xs text-slate-500">All data is immutably recorded on-chain</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="space-y-1.5">
                <label htmlFor="landID" className="flex items-center gap-1.5 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  <MapPin size={11} /> Land ID
                </label>
                <input
                  id="landID"
                  placeholder="e.g. LAND100"
                  value={form.landID}
                  onChange={(e) => setForm({ ...form, landID: e.target.value.toUpperCase() })}
                  className={`w-full bg-slate-800 border rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 transition-colors font-mono
                    ${errors.landID ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/20" : "border-slate-700 focus:border-cyan-500 focus:ring-cyan-500/30"}`}
                />
                {errors.landID && <p className="text-xs text-red-400 mt-1">{errors.landID}</p>}
              </div>
            </div>

            <div>
              <div className="space-y-1.5">
                <label htmlFor="proofType" className="flex items-center gap-1.5 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  <Tag size={11} /> Proof Type
                </label>
                <select
                  id="proofType"
                  value={form.proofType}
                  onChange={(e) => setForm({ ...form, proofType: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-colors appearance-none"
                >
                  <option value="SaleDeed">Sale Deed</option>
                  <option value="SurveyMap">Survey Map</option>
                  <option value="OwnershipCertificate">Ownership Certificate</option>
                </select>
              </div>
            </div>
<div>
  <div className="space-y-1.5">
    <label className="flex items-center gap-1.5 text-xs font-medium text-slate-400 uppercase tracking-wider">
      Upload Document
    </label>

    <input
      type="file"
      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
      onChange={handleFileUpload}
      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100"
    />

    <p className="text-xs text-slate-600">
      SHA-256 hash will be generated automatically.
    </p>
  </div>
</div>
            <div>
              <div className="space-y-1.5">
                <label htmlFor="dataHash" className="flex items-center gap-1.5 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  <Hash size={11} /> Document Hash
                </label>
                <input
                  id="dataHash"
                  placeholder="e.g. SHA256:abc123... or HASH111"
                  value={form.dataHash}
                  onChange={(e) => setForm({ ...form, dataHash: e.target.value })}
                  className={`w-full bg-slate-800 border rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 transition-colors font-mono
                    ${errors.dataHash ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/20" : "border-slate-700 focus:border-cyan-500 focus:ring-cyan-500/30"}`}
                />
                {errors.dataHash && <p className="text-xs text-red-400 mt-1">{errors.dataHash}</p>}
                <p className="text-xs text-slate-600">Generate this hash from the original document using SHA-256.</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-semibold text-sm rounded-lg transition-all shadow-lg shadow-cyan-500/20"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-900/50 border-t-slate-900 rounded-full animate-spin" />
                    Committing to Ledger…
                  </>
                ) : (
                  <>
                    <Upload size={15} />
                    Submit to Fabric
                  </>
                )}
              </button>
            </div>
          </div>
        </Card>

        <p className="text-xs text-slate-600 text-center mt-4">
          This action invokes <code className="text-slate-500 font-mono">StoreProof(landID, dataHash, proofType)</code> on the chaincode.
        </p>
      </div>
    </div>
  );
}
