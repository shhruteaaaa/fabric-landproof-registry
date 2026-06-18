import { useState } from "react";
import { Search, Clock, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { PageHeader, Card, ProofTypeBadge } from "../components/UI";

function formatTime(iso) {
  return new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button onClick={copy} className="p-1 rounded text-slate-600 hover:text-slate-300 transition-colors">
      {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
    </button>
  );
}

const SORT_OPTIONS = ["timestamp", "proofType", "landID"];

export default function ProofHistory({ proofs, setCurrentLandID }) {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [sortBy, setSortBy] = useState("timestamp");
  const [sortDir, setSortDir] = useState("desc");
  const [filter, setFilter] = useState("all");
  const [blockchainProofs, setBlockchainProofs] = useState([]);
  const handleSearch = async () => {

  setSearched(true);

  if (!query.trim()) return;

  try {

    const response = await fetch(
      `http://localhost:5000/api/history/${query.trim()}`
    );

    const data = await response.json();

    const formatted = data.map((proof, index) => ({
      id: index,
      landID: query.trim(),
      proofType: proof.proofType,
      dataHash: proof.dataHash,
      submittedBy: proof.submittedBy,
      timestamp: proof.timestamp,
      blockNumber: "-",
      verified: true,
    }));

    setBlockchainProofs(formatted);

  } catch (err) {

    console.error(err);
    alert("Search failed");

  }
};
  const handleKeyDown = (e) => { if (e.key === "Enter") handleSearch(); };

  const filtered = blockchainProofs.filter((p) => {
    const matchID = !searched || !query.trim() || p.landID.toLowerCase().includes(query.toLowerCase().trim());
    const matchType = filter === "all" || p.proofType === filter;
    return matchID && matchType;
  });

  const sorted = [...filtered].sort((a, b) => {
    let av = a[sortBy], bv = b[sortBy];
    if (typeof av === "string") av = av.toLowerCase(), bv = bv.toLowerCase();
    if (av < bv) return sortDir === "asc" ? -1 : 1;
    if (av > bv) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else { setSortBy(col); setSortDir("desc"); }
  };

  const SortIcon = ({ col }) => {
    if (sortBy !== col) return <ChevronDown size={12} className="text-slate-600" />;
    return sortDir === "asc" ? <ChevronUp size={12} className="text-cyan-400" /> : <ChevronDown size={12} className="text-cyan-400" />;
  };

  return (
    <div className="p-8">
      <PageHeader title="Proof History" subtitle={`${sorted.length} record${sorted.length !== 1 ? "s" : ""} found`} />

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="flex flex-1 min-w-56 items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 focus-within:border-cyan-500 focus-within:ring-1 focus-within:ring-cyan-500/20 transition-all">
          <Search size={14} className="text-slate-500 flex-shrink-0" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); if (!e.target.value.trim()) setSearched(false); }}
            onKeyDown={handleKeyDown}
            placeholder="Search by Land ID…"
            className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none font-mono"
          />
          {query && (
            <button onClick={() => { setQuery(""); setSearched(false); }} className="text-slate-600 hover:text-slate-300 text-xs">✕</button>
          )}
        </div>
        <button
          onClick={handleSearch}
          className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm rounded-lg transition-colors"
        >
          Search
        </button>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-cyan-500 appearance-none"
        >
          <option value="all">All Types</option>
          <option value="SaleDeed">Sale Deed</option>
          <option value="SurveyMap">Survey Map</option>
          <option value="OwnershipCertificate">Ownership Certificate</option>
        </select>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/80">
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("landID")} className="flex items-center gap-1 text-xs font-medium text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors">
                    Land ID <SortIcon col="landID" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("proofType")} className="flex items-center gap-1 text-xs font-medium text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors">
                    Proof Type <SortIcon col="proofType" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Data Hash</span>
                </th>
                <th className="px-5 py-3 text-left">
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Submitted By</span>
                </th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("timestamp")} className="flex items-center gap-1 text-xs font-medium text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors">
                    Timestamp <SortIcon col="timestamp" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Block</span>
                </th>
                <th className="px-5 py-3 text-left">
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Status</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {sorted.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-500">
                    <Clock size={24} className="mx-auto mb-2 opacity-30" />
                    No proofs found for <span className="font-mono text-slate-400">{query || "this filter"}</span>
                  </td>
                </tr>
              ) : (
                sorted.map((proof) => (
                  <tr key={proof.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-sm text-cyan-400 font-medium">{proof.landID}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <ProofTypeBadge type={proof.proofType} />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1">
                        <span className="font-mono text-xs text-slate-300 bg-slate-800 px-2 py-0.5 rounded">{proof.dataHash}</span>
                        <CopyButton text={proof.dataHash} />
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div title={proof.submittedBy}>
                        <p className="text-xs text-slate-300 font-mono">{proof.submittedBy.split("::")[0]}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{proof.submittedBy.split("CN=")[1]?.split(",")[0]}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs text-slate-400">{formatTime(proof.timestamp)}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs text-slate-500 font-mono">#{proof.blockNumber}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      {proof.verified
                        ? <span className="inline-flex items-center gap-1 text-xs text-emerald-400"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />Verified</span>
                        : <span className="inline-flex items-center gap-1 text-xs text-amber-400"><span className="w-1.5 h-1.5 rounded-full bg-amber-400" />Unverified</span>}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-slate-800 flex items-center justify-between">
          <p className="text-xs text-slate-500">
  {sorted.length} records from blockchain
</p>
          <p className="text-xs text-slate-600 font-mono">GetAllProofs(landID)</p>
        </div>
      </Card>
    </div>
  );
}
