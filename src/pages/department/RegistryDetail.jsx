import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft, Check, Clock, FileText, Download, Eye, Copy, CheckCheck,
  AlertTriangle, ShieldCheck, User, MapPin, ScrollText, History,
} from "lucide-react";
import { Card } from "../../components/UI";
import { DeedBadge, RegistryStatusBadge, formatDate } from "../../components/department/DepartmentUI";
import { findRecord } from "../../data/departmentSampleData";

const PROCESS_STAGES = ["Registry Submitted", "Documents Received", "Under Review", "Hash Generation", "Verified"];

const STAGE_BY_STATUS = {
  Scheduled: 0,
  Submitted: 1,
  "Under Review": 2,
  "Document Issue": 2,
  Verified: 5,
};

function ProcessTimeline({ status }) {
  const activeIndex = STAGE_BY_STATUS[status] ?? 0;
  const isIssue = status === "Document Issue";

  return (
    <Card className="p-6">
      <h2 className="text-base font-bold text-bhusetu-navy-900 mb-6">Registration Process</h2>
      <div className="flex items-start">
        {PROCESS_STAGES.map((stage, i) => {
          const done = i < activeIndex;
          const current = i === activeIndex && !done && activeIndex < 5;
          const isLast = i === PROCESS_STAGES.length - 1;
          const stageIssue = isIssue && i === 2;
          return (
            <div key={stage} className={`flex items-center ${isLast ? "" : "flex-1"}`}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border-2 ${
                    stageIssue
                      ? "bg-red-100 border-red-400 text-red-600"
                      : done
                      ? "bg-bhusetu-green-500 border-bhusetu-green-500 text-white"
                      : current
                      ? "bg-white border-bhusetu-blue-600 text-bhusetu-blue-700"
                      : "bg-white border-slate-300 text-slate-300"
                  }`}
                >
                  {stageIssue ? <AlertTriangle size={16} /> : done ? <Check size={17} /> : current ? <Clock size={15} /> : <span className="text-xs font-bold">{i + 1}</span>}
                </div>
                <p className={`mt-2 text-xs font-semibold text-center w-24 ${done || current || stageIssue ? "text-bhusetu-navy-900" : "text-slate-400"}`}>{stage}</p>
              </div>
              {!isLast && <div className={`flex-1 h-0.5 mt-[-20px] ${done ? "bg-bhusetu-green-500" : "bg-slate-200"}`} />}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default function RegistryDetail() {
  const { khasra } = useParams();
  const navigate = useNavigate();
  const record = findRecord(decodeURIComponent(khasra));
  const [copied, setCopied] = useState(false);

  if (!record) {
    return (
      <div className="p-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm font-semibold text-bhusetu-blue-700 mb-4">
          <ArrowLeft size={15} /> Back
        </button>
        <Card className="p-10 text-center">
          <p className="text-slate-500">No registry record found for "{khasra}".</p>
        </Card>
      </div>
    );
  }

  const copyHash = () => {
    navigator.clipboard?.writeText(record.hash || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const docToneClass = (status) => {
    if (status === "Missing") return "text-red-700 bg-red-50 border-red-200";
    if (status === "Under Review") return "text-amber-700 bg-amber-50 border-amber-200";
    return "text-bhusetu-green-700 bg-bhusetu-green-50 border-bhusetu-green-200";
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm font-semibold text-bhusetu-blue-700 mb-4 hover:underline">
        <ArrowLeft size={15} /> Back
      </button>

      <div className="flex items-start justify-between mb-6 pb-4 border-b border-bhusetu-navy-100">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-bhusetu-navy-900 font-heading font-mono">{record.khasra}</h1>
            <RegistryStatusBadge status={record.status} />
          </div>
          <p className="text-sm text-slate-500 flex items-center gap-1.5"><MapPin size={13} /> {record.location} · {record.propertyType}</p>
        </div>
        <DeedBadge type={record.deedType} />
      </div>

      <div className="space-y-6">
        <ProcessTimeline status={record.status} />

        {record.status === "Document Issue" && (
          <Card className="p-5 border-red-200 bg-red-50/60">
            <h2 className="text-sm font-bold text-red-800 flex items-center gap-2 mb-1.5">
              <AlertTriangle size={16} /> Action Required
            </h2>
            <p className="text-sm text-red-700 mb-4">{record.issue}</p>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors">
                Request Correction
              </button>
              <button className="px-4 py-2 rounded-full bg-white border border-red-300 text-red-700 hover:bg-red-50 text-xs font-semibold transition-colors">
                Mark for Review
              </button>
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="text-base font-bold text-bhusetu-navy-900 mb-4 flex items-center gap-2">
                <ScrollText size={16} className="text-bhusetu-blue-700" /> Property & Registry Information
              </h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                {[
                  ["Khasra Number", record.khasra],
                  ["Property Type", record.propertyType],
                  ["Location", record.location],
                  ["District / State", `${record.district}, ${record.state}`],
                  ["Deed Type", record.deedType],
                  ["Registration Date", formatDate(record.registrationDate)],
                  ["Registration Office", record.registrationOffice],
                  ["Reference No.", record.referenceNo],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-0.5">{label}</dt>
                    <dd className="text-bhusetu-navy-900 font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </Card>

            <Card className="p-6">
              <h2 className="text-base font-bold text-bhusetu-navy-900 mb-4 flex items-center gap-2">
                <User size={16} className="text-bhusetu-blue-700" /> Owner Details
              </h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-0.5">Owner Name</dt>
                  <dd className="text-bhusetu-navy-900 font-medium">{record.owner}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-0.5">Mobile Number</dt>
                  <dd className="text-bhusetu-navy-900 font-medium">{record.ownerMobile}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-0.5">Address</dt>
                  <dd className="text-bhusetu-navy-900 font-medium">{record.ownerAddress}</dd>
                </div>
              </dl>
            </Card>

            <Card className="p-6">
              <h2 className="text-base font-bold text-bhusetu-navy-900 mb-4 flex items-center gap-2">
                <FileText size={16} className="text-bhusetu-blue-700" /> Documents
              </h2>
              <div className="space-y-2">
                {record.documents.map((doc) => (
                  <div key={doc.name} className={`flex items-center justify-between px-4 py-3 rounded-xl border ${docToneClass(doc.status)}`}>
                    <div className="flex items-center gap-2.5">
                      <FileText size={15} />
                      <span className="text-sm font-medium text-bhusetu-navy-900">{doc.name}</span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white/70">{doc.status}</span>
                    </div>
                    {doc.status !== "Missing" && (
                      <div className="flex items-center gap-3">
                        <button className="text-slate-400 hover:text-bhusetu-blue-700" title="View"><Eye size={15} /></button>
                        <button className="text-slate-400 hover:text-bhusetu-blue-700" title="Download"><Download size={15} /></button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {record.chainOfTitle.length > 0 && (
              <Card className="p-6">
                <h2 className="text-base font-bold text-bhusetu-navy-900 mb-5 flex items-center gap-2">
                  <History size={16} className="text-bhusetu-blue-700" /> Chain of Title
                </h2>
                <div className="space-y-0">
                  {record.chainOfTitle.map((entry, i) => {
                    const isLast = i === record.chainOfTitle.length - 1;
                    return (
                      <div key={i} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full flex-shrink-0 mt-1.5 ${isLast ? "bg-bhusetu-green-500" : "bg-bhusetu-blue-400"}`} />
                          {!isLast && <div className="w-0.5 flex-1 bg-slate-200 my-1" />}
                        </div>
                        <div className={`pb-6 ${isLast ? "" : ""}`}>
                          <p className="text-sm font-bold text-bhusetu-navy-900">{entry.year} · {entry.event}</p>
                          <p className="text-sm text-slate-600 mt-0.5">Owner: {entry.owner} · {entry.deedType}</p>
                          <p className="font-mono text-xs text-slate-400 mt-1">{entry.hash.slice(0, 16)}…{entry.hash.slice(-8)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            {record.hash ? (
              <div className="p-5 rounded-2xl shadow-card bg-bhusetu-navy-900 text-white">
                <h2 className="text-sm font-bold flex items-center gap-2 mb-1 text-bhusetu-gold-400">
                  <ShieldCheck size={16} /> Digital Verification Proof
                </h2>
                <p className="text-xs text-bhusetu-navy-300 mb-3">SHA-256 hash generated from the registered document set.</p>
                <p className="font-mono text-[11px] leading-relaxed break-all bg-white/10 rounded-lg p-3 mb-3">{record.hash}</p>
                <button
                  onClick={copyHash}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-bhusetu-gold-500 hover:bg-bhusetu-gold-600 text-bhusetu-navy-900 text-xs font-bold transition-colors"
                >
                  {copied ? <><CheckCheck size={14} /> Copied</> : <><Copy size={14} /> Copy Hash</>}
                </button>
              </div>
            ) : (
              <Card className="p-5">
                <h2 className="text-sm font-bold text-bhusetu-navy-900 flex items-center gap-2 mb-1">
                  <ShieldCheck size={16} className="text-slate-300" /> Digital Verification Proof
                </h2>
                <p className="text-xs text-slate-500">A verification hash will be generated once this record is Verified.</p>
              </Card>
            )}

            <Card className="p-5">
              <h2 className="text-sm font-bold text-bhusetu-navy-900 mb-3">Status</h2>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-500">Current Status</span>
                <RegistryStatusBadge status={record.status} />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Last Updated</span>
                <span className="text-bhusetu-navy-900 font-medium">{formatDate(record.lastUpdated)}</span>
              </div>
            </Card>

            <Link
              to="/department/records"
              className="block text-center px-4 py-2.5 rounded-full bg-white border border-slate-300 text-bhusetu-navy-800 hover:bg-slate-50 text-sm font-semibold transition-colors"
            >
              Back to Registry Records
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
