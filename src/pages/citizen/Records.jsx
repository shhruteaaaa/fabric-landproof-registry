import { useState } from "react";
import jsPDF from "jspdf";
import { Search, MapPin, User, Tag, CalendarClock, Hash, Copy, Check, Download, ShieldCheck, ArrowRight } from "lucide-react";
import { PageHeader, Card, ProofTypeBadge } from "../../components/UI";

const SAMPLE_LANDS = [
  {
    khasra: "KH-1042/A", location: "Whitefield, Bengaluru", owner: "Ramesh Kumar",
    deedType: "SaleDeed", status: "Verified", registrationDate: "2026-06-01",
    hash: "3a7f9c2e8b1d4f6a0c5e9b2d7f1a4c8e6b3d9f2a7c1e5b8d4f0a6c3e9b7d2f5a",
  },
  {
    khasra: "KH-2087/B", location: "Indiranagar, Bengaluru", owner: "Anita Sharma",
    deedType: "OwnershipDeed", status: "Verified", registrationDate: "2026-07-12",
    hash: "8e1b4d7f2a9c6e3b0d5f8a1c4e7b2d9f6a3c0e5b8d1f4a7c2e9b6d3f0a5c8e1b",
  },
  {
    khasra: "KH-3311/C", location: "Koramangala, Bengaluru", owner: "Suresh Rao",
    deedType: "GiftDeed", status: "Under Review", registrationDate: "2026-05-20",
    hash: "5c8e1b4d7f2a9c6e3b0d5f8a1c4e7b2d9f6a3c0e5b8d1f4a7c2e9b6d3f0a5c8e",
  },
];

function StatusPill({ status }) {
  const tones = {
    Scheduled: "bg-bhusetu-gold-100 text-bhusetu-gold-800",
    Submitted: "bg-bhusetu-blue-100 text-bhusetu-blue-800",
    "Under Review": "bg-amber-100 text-amber-800",
    Verified: "bg-bhusetu-green-100 text-bhusetu-green-800",
  };
  return <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${tones[status] || "bg-slate-100 text-slate-700"}`}>{status}</span>;
}

function formatDate(value) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function generateDocument(record) {
  const doc = new jsPDF();
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("BHUSETU LAND REGISTRY", 105, 20, { align: "center" });
  doc.setFontSize(13);
  doc.text("Registered Document", 105, 29, { align: "center" });
  doc.line(20, 35, 190, 35);

  let y = 50;
  const row = (label, value) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, 20, y);
    doc.setFont("helvetica", "normal");
    doc.text(String(value), 80, y);
    y += 12;
  };
  row("Khasra Number", record.khasra);
  row("Location", record.location);
  row("Owner Name", record.owner);
  row("Deed Type", record.deedType);
  row("Registration Date", formatDate(record.registrationDate));
  row("Status", record.status);
  row("Verification Code", `${record.hash.slice(0, 20)}…`);

  doc.line(20, y + 5, 190, y + 5);
  doc.setFontSize(10);
  doc.text("This document was generated from the digital proof registered on BhuSetu.", 20, y + 16);
  doc.text("BhuSetu is a demonstration project and not an official government service.", 20, y + 23);

  doc.save(`${record.khasra.replace(/\W+/g, "_")}_Document.pdf`);
}

export default function CitizenRecords() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [hashInput, setHashInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [downloadResult, setDownloadResult] = useState(null); // null | "success" | "error"

  const q = query.trim().toLowerCase();
  const results = q
    ? SAMPLE_LANDS.filter((r) => r.khasra.toLowerCase().includes(q) || r.location.toLowerCase().includes(q) || r.owner.toLowerCase().includes(q))
    : SAMPLE_LANDS;

  const selectRecord = (r) => {
    setSelected(r);
    setDownloadResult(null);
  };

  const copyHash = () => {
    if (!selected) return;
    navigator.clipboard.writeText(selected.hash).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const useThisHash = () => {
    if (!selected) return;
    setHashInput(selected.hash);
    setDownloadResult(null);
  };

  const handleDownload = () => {
    const match = SAMPLE_LANDS.find((r) => r.hash === hashInput.trim());
    if (!match) {
      setDownloadResult("error");
      return;
    }
    setDownloadResult("success");
    generateDocument(match);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <PageHeader title="My Land Records" subtitle="Search your property and download your verified document using its verification code" />

      <div className="mb-3 px-4 py-2.5 bg-bhusetu-gold-50 border border-bhusetu-gold-200 rounded-xl">
        <p className="text-sm text-bhusetu-gold-800">Sample records shown below for demonstration.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT HALF — Search + Land Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-full px-4 py-3">
            <Search size={16} className="text-slate-400 flex-shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by location or Khasra Number…"
              className="flex-1 bg-transparent text-base text-bhusetu-navy-900 placeholder-slate-400 focus:outline-none"
            />
          </div>

          <Card className="overflow-hidden">
            <div className="divide-y divide-slate-100">
              {results.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-slate-400">No properties match your search.</p>
              ) : (
                results.map((r) => (
                  <button
                    key={r.khasra}
                    onClick={() => selectRecord(r)}
                    className={`w-full flex items-center gap-3 px-5 py-3.5 text-left transition-colors ${selected?.khasra === r.khasra ? "bg-bhusetu-blue-50" : "hover:bg-slate-50"}`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-bhusetu-blue-50 text-bhusetu-blue-700 flex items-center justify-center flex-shrink-0">
                      <MapPin size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-bhusetu-navy-900 font-mono">{r.khasra}</p>
                      <p className="text-sm text-slate-500 truncate">{r.location} · {r.owner}</p>
                    </div>
                    <StatusPill status={r.status} />
                  </button>
                ))
              )}
            </div>
          </Card>

          {selected && (
            <Card className="p-5">
              <h2 className="text-base font-bold text-bhusetu-navy-900 mb-4">Property Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-4">
                <div className="flex items-start gap-2"><MapPin size={14} className="text-bhusetu-blue-700 mt-0.5 flex-shrink-0" /><div><p className="text-xs text-slate-400 uppercase tracking-widest">Khasra Number</p><p className="font-mono text-bhusetu-navy-900">{selected.khasra}</p></div></div>
                <div className="flex items-start gap-2"><User size={14} className="text-bhusetu-blue-700 mt-0.5 flex-shrink-0" /><div><p className="text-xs text-slate-400 uppercase tracking-widest">Owner</p><p className="text-bhusetu-navy-900">{selected.owner}</p></div></div>
                <div className="flex items-start gap-2"><Tag size={14} className="text-bhusetu-blue-700 mt-0.5 flex-shrink-0" /><div><p className="text-xs text-slate-400 uppercase tracking-widest">Deed Type</p><ProofTypeBadge type={selected.deedType} /></div></div>
                <div className="flex items-start gap-2"><CalendarClock size={14} className="text-bhusetu-blue-700 mt-0.5 flex-shrink-0" /><div><p className="text-xs text-slate-400 uppercase tracking-widest">Registered</p><p className="text-bhusetu-navy-900">{formatDate(selected.registrationDate)}</p></div></div>
              </div>

              <div className="bg-bhusetu-navy-50 border border-bhusetu-navy-100 rounded-md p-3.5">
                <p className="text-xs font-semibold text-bhusetu-navy-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                  <Hash size={12} /> Verification Code (Blockchain Proof)
                </p>
                <p className="text-xs font-mono text-bhusetu-navy-800 break-all mb-3">{selected.hash}</p>
                <div className="flex gap-2">
                  <button onClick={copyHash} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-bhusetu-navy-200 bg-white text-bhusetu-navy-700 text-sm font-semibold hover:bg-bhusetu-navy-50 transition-colors">
                    {copied ? <Check size={13} className="text-bhusetu-green-600" /> : <Copy size={13} />} {copied ? "Copied" : "Copy Code"}
                  </button>
                  <button onClick={useThisHash} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-bhusetu-navy-900 hover:bg-bhusetu-navy-800 text-white text-sm font-semibold transition-colors">
                    Use for Download <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* RIGHT HALF — Download Document */}
        <div>
          <Card className="p-5 h-fit lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-bhusetu-green-50 text-bhusetu-green-700 flex items-center justify-center flex-shrink-0">
                <Download size={18} />
              </div>
              <div>
                <p className="text-base font-bold text-bhusetu-navy-900">Download Your Document</p>
                <p className="text-sm text-slate-500">Enter the verification code to retrieve your registered document</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wide">Verification Code</label>
                <input
                  value={hashInput}
                  onChange={(e) => { setHashInput(e.target.value); setDownloadResult(null); }}
                  placeholder="Paste the verification code here"
                  className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-3 text-sm text-bhusetu-navy-900 placeholder-slate-400 focus:outline-none focus:border-bhusetu-blue-600 focus:ring-1 focus:ring-bhusetu-blue-500/30 transition-colors font-mono"
                />
                <p className="text-xs text-slate-400">Search for your property on the left, then use "Use for Download" to fill this in automatically — or paste it yourself if you already have it.</p>
              </div>

              <button
                onClick={handleDownload}
                disabled={!hashInput.trim()}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-bhusetu-green-600 hover:bg-bhusetu-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-base rounded-full transition-all"
              >
                <Download size={16} /> Download Document
              </button>

              {downloadResult === "success" && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-md bg-bhusetu-green-50 border border-bhusetu-green-200">
                  <ShieldCheck size={16} className="text-bhusetu-green-700 flex-shrink-0" />
                  <p className="text-sm text-bhusetu-green-800">Verified — your document has been downloaded.</p>
                </div>
              )}
              {downloadResult === "error" && (
                <div className="px-4 py-3 rounded-md bg-maroon-50 border border-maroon-200">
                  <p className="text-sm text-maroon-700">No document found for this verification code. Please check and try again.</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
