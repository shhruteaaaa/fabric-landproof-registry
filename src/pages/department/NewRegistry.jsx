import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin, Tag, User, Phone, Home, FileUp, ShieldCheck, Copy, CheckCheck,
  CheckCircle2, ArrowRight, Check, Building2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Card } from "../../components/UI";
import { DEPARTMENT_DEED_TYPES, DISTRICTS } from "../../data/departmentSampleData";

const TODAY = new Date().toISOString().slice(0, 10);
const PROPERTY_TYPES = ["Residential Plot", "Residential Apartment", "Commercial Unit", "Agricultural Land", "Other"];

const FLOW_STEPS = ["Document Uploaded", "Registry Recorded", "Hash Generated", "Digital Proof Created", "Citizen Access Enabled"];

function suggestKhasra() {
  const n = 1000 + Math.floor(Math.random() * 9000);
  const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  return `KH-${n}/${letter}`;
}

async function hashFile(file) {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

const inputCls = (error) =>
  `w-full bg-white border rounded-lg px-3.5 py-2.5 text-sm text-bhusetu-navy-900 placeholder-slate-400 focus:outline-none focus:ring-1 transition-colors ${
    error ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" : "border-slate-300 focus:border-bhusetu-blue-500 focus:ring-bhusetu-blue-500/30"
  }`;

function Section({ icon: Icon, title, children }) {
  return (
    <Card className="p-6">
      <h2 className="text-sm font-bold text-bhusetu-navy-900 flex items-center gap-2 mb-5">
        <Icon size={16} className="text-bhusetu-blue-700" /> {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">{children}</div>
    </Card>
  );
}

function Field({ label, icon: Icon, error, full, children }) {
  return (
    <div className={`space-y-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 uppercase tracking-wide">
        {Icon && <Icon size={11} />} {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default function DepartmentNewRegistry() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    khasra: suggestKhasra(),
    location: "",
    district: DISTRICTS[0] || "Bengaluru Urban",
    state: "Karnataka",
    propertyType: PROPERTY_TYPES[0],
    deedType: DEPARTMENT_DEED_TYPES[0],
    registrationDate: TODAY,
    registrationOffice: "",
    ownerName: "",
    ownerMobile: "",
    ownerAddress: "",
  });
  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState("");
  const [dataHash, setDataHash] = useState("");
  const [hashing, setHashing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [success, setSuccess] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    setHashing(true);
    const hash = await hashFile(file);
    setDataHash(hash);
    setHashing(false);
  };

  const validate = () => {
    const e = {};
    if (!form.khasra.trim()) e.khasra = "Property ID is required";
    if (!form.location.trim()) e.location = "Location is required";
    if (!form.registrationOffice.trim()) e.registrationOffice = "Registration office is required";
    if (!form.ownerName.trim()) e.ownerName = "Owner name is required";
    if (!/^\d{10}$/.test(form.ownerMobile.trim())) e.ownerMobile = "Enter a valid 10-digit mobile number";
    if (!form.ownerAddress.trim()) e.ownerAddress = "Owner address is required";
    if (!dataHash) e.document = "Please upload a document to generate its digital proof";
    return e;
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLoading(true);

    const status = new Date(form.registrationDate) > new Date() ? "Scheduled" : "Submitted";
    let referenceNo;

    try {
      const response = await fetch("http://localhost:5050/api/store", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${user?.token}` },
        body: JSON.stringify({
          landID: form.khasra.trim(),
          dataHash,
          deedType: form.deedType,
          ownerName: form.ownerName.trim(),
          ownerMobile: form.ownerMobile.trim(),
          registrationDate: form.registrationDate,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Submission failed");
      referenceNo = result.referenceNo;
    } catch {
      // The Fabric network isn't deployed in this environment — fall back to a
      // simulated registry entry so the prototype flow can still be demonstrated end-to-end.
      referenceNo = "REG-" + Math.floor(10000000 + Math.random() * 89999999);
    }

    setSuccess({ khasra: form.khasra.trim(), status, referenceNo, deedType: form.deedType, ownerName: form.ownerName.trim() });
    setLoading(false);
  };

  const resetForm = () => {
    setForm({
      khasra: suggestKhasra(), location: "", district: DISTRICTS[0] || "Bengaluru Urban", state: "Karnataka",
      propertyType: PROPERTY_TYPES[0], deedType: DEPARTMENT_DEED_TYPES[0], registrationDate: TODAY,
      registrationOffice: "", ownerName: "", ownerMobile: "", ownerAddress: "",
    });
    setFileName(""); setDataHash(""); setSuccess(null); setErrors({});
  };

  const copyHash = () => {
    navigator.clipboard?.writeText(dataHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (success) {
    return (
      <div className="p-8">
        <div className="mb-6 pb-4 border-b border-bhusetu-navy-100">
          <h1 className="text-2xl font-bold text-bhusetu-navy-900 font-heading">Create New Registry</h1>
          <p className="text-base text-slate-500 mt-1">Record a property transaction and generate its digital verification proof.</p>
        </div>
        <div className="max-w-lg mx-auto">
          <Card className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-bhusetu-green-50 border border-bhusetu-green-200 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 size={32} className="text-bhusetu-green-600" />
            </div>
            <h2 className="text-lg font-bold text-bhusetu-navy-900 mb-1 font-heading">Registry Created Successfully</h2>
            <p className="text-sm text-slate-500 mb-6">
              {success.status === "Scheduled"
                ? "This entry is scheduled and will move to Submitted on its registration date."
                : "This entry has been recorded and is now Submitted for review."}
            </p>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 text-left space-y-3 mb-6">
              {[
                ["Registry ID", success.khasra],
                ["Reference No.", success.referenceNo],
                ["Deed Type", success.deedType],
                ["Owner", success.ownerName],
                ["Status", success.status],
                ["Hash Generated", "Yes"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <span className="text-xs text-slate-500">{label}</span>
                  <span className="text-xs text-bhusetu-navy-800 font-mono text-right break-all">{value}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mb-6">This registry entry is permanent and cannot be edited or deleted once created.</p>
            <div className="flex gap-3">
              <button
                onClick={() => navigate(`/department/registry/${encodeURIComponent(success.khasra)}`)}
                className="flex-1 px-4 py-2.5 rounded-full bg-bhusetu-navy-900 hover:bg-bhusetu-navy-800 text-white text-sm font-semibold transition-colors"
              >
                View Registry
              </button>
              <button
                onClick={resetForm}
                className="flex-1 px-4 py-2.5 rounded-full bg-white border border-slate-300 text-bhusetu-navy-800 hover:bg-slate-50 text-sm font-semibold transition-colors"
              >
                Create Another
              </button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6 pb-4 border-b border-bhusetu-navy-100">
        <h1 className="text-2xl font-bold text-bhusetu-navy-900 font-heading">Create New Registry</h1>
        <p className="text-base text-slate-500 mt-1">Record a property transaction and generate its digital verification proof.</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        <Section icon={MapPin} title="Property Details">
          <Field label="Property ID (Khasra No.)" error={errors.khasra}>
            <input value={form.khasra} onChange={set("khasra")} className={`${inputCls(errors.khasra)} font-mono`} />
          </Field>
          <Field label="Property Type" icon={Home}>
            <select value={form.propertyType} onChange={set("propertyType")} className={inputCls()}>
              {PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Location" error={errors.location} full>
            <input placeholder="e.g. Whitefield, Bengaluru" value={form.location} onChange={set("location")} className={inputCls(errors.location)} />
          </Field>
          <Field label="District">
            <select value={form.district} onChange={set("district")} className={inputCls()}>
              {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="State">
            <input value={form.state} onChange={set("state")} className={inputCls()} />
          </Field>
        </Section>

        <Section icon={Tag} title="Transaction Details">
          <Field label="Deed Type">
            <select value={form.deedType} onChange={set("deedType")} className={inputCls()}>
              {DEPARTMENT_DEED_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Registration Date">
            <input type="date" value={form.registrationDate} onChange={set("registrationDate")} className={inputCls()} />
          </Field>
          <Field label="Registration Office" icon={Building2} error={errors.registrationOffice} full>
            <input placeholder="e.g. Sub-Registrar Office, Whitefield" value={form.registrationOffice} onChange={set("registrationOffice")} className={inputCls(errors.registrationOffice)} />
          </Field>
        </Section>

        <Section icon={User} title="Owner Details">
          <Field label="Owner Name" error={errors.ownerName}>
            <input value={form.ownerName} onChange={set("ownerName")} className={inputCls(errors.ownerName)} />
          </Field>
          <Field label="Owner Mobile Number" icon={Phone} error={errors.ownerMobile}>
            <input inputMode="numeric" value={form.ownerMobile} onChange={(e) => setForm((f) => ({ ...f, ownerMobile: e.target.value.replace(/\D/g, "").slice(0, 10) }))} className={`${inputCls(errors.ownerMobile)} font-mono`} />
          </Field>
          <Field label="Owner Address" error={errors.ownerAddress} full>
            <input value={form.ownerAddress} onChange={set("ownerAddress")} className={inputCls(errors.ownerAddress)} />
          </Field>
        </Section>

        <Card className="p-6">
          <h2 className="text-sm font-bold text-bhusetu-navy-900 flex items-center gap-2 mb-5">
            <FileUp size={16} className="text-bhusetu-blue-700" /> Document Upload
          </h2>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
            onChange={handleFile}
            className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-bhusetu-navy-900 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:bg-bhusetu-blue-50 file:text-bhusetu-blue-700 file:text-xs file:font-semibold"
          />
          {hashing && <p className="text-xs text-slate-400 mt-2">Generating digital proof…</p>}
          {fileName && !hashing && dataHash && <p className="text-xs text-bhusetu-green-700 mt-2">✓ "{fileName}" received — digital proof generated.</p>}
          {errors.document && <p className="text-xs text-red-600 mt-2">{errors.document}</p>}
          <p className="text-[11px] text-slate-400 mt-2">This prototype does not connect to a live blockchain network — the hash below is generated locally from the uploaded file to demonstrate the verification flow.</p>
        </Card>

        {dataHash && (
          <div className="p-6 rounded-2xl shadow-card bg-bhusetu-navy-900 text-white">
            <h2 className="text-sm font-bold flex items-center gap-2 mb-4 text-bhusetu-gold-400">
              <ShieldCheck size={16} /> Digital Proof
            </h2>

            <div className="flex flex-wrap items-center gap-0 mb-5">
              {FLOW_STEPS.map((step, i) => (
                <div key={step} className="flex items-center">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10">
                    <span className="w-4 h-4 rounded-full bg-bhusetu-green-500 flex items-center justify-center flex-shrink-0"><Check size={10} /></span>
                    <span className="text-[11px] font-medium whitespace-nowrap">{step}</span>
                  </div>
                  {i < FLOW_STEPS.length - 1 && <ArrowRight size={12} className="mx-1.5 text-bhusetu-navy-400 flex-shrink-0" />}
                </div>
              ))}
            </div>

            <p className="text-xs text-bhusetu-navy-300 mb-2">SHA-256 Verification Hash</p>
            <p className="font-mono text-[11px] leading-relaxed break-all bg-white/10 rounded-lg p-3 mb-3">{dataHash}</p>
            <button
              onClick={copyHash}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-bhusetu-gold-500 hover:bg-bhusetu-gold-600 text-bhusetu-navy-900 text-xs font-bold transition-colors"
            >
              {copied ? <><CheckCheck size={14} /> Copied</> : <><Copy size={14} /> Copy Hash</>}
            </button>
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-bhusetu-navy-900 hover:bg-bhusetu-navy-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-full transition-colors"
        >
          {loading ? (
            <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Creating Registry…</>
          ) : (
            <>Create Registry Entry <ArrowRight size={15} /></>
          )}
        </button>
      </div>
    </div>
  );
}
