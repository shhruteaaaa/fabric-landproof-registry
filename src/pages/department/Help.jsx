import { useState } from "react";
import { HelpCircle, ChevronDown, Phone, Mail, ListChecks, FilePlus, ShieldCheck, Search } from "lucide-react";
import { Card } from "../../components/UI";

const FAQS = [
  {
    q: "How do I register a new property?",
    a: "Go to \"New Registry\" from the sidebar and complete the five sections — Property Details, Transaction Details, Owner Details, Document Upload, and Digital Proof. Once submitted, the entry is permanently recorded and cannot be edited or deleted.",
  },
  {
    q: "What does each registry status mean?",
    a: "Scheduled: the registration date is in the future. Submitted: the entry has been recorded and is awaiting review. Under Review: an officer is checking the submitted documents. Document Issue: a document is missing or doesn't match and needs correction. Verified: the record is complete and its digital verification hash has been generated.",
  },
  {
    q: "How is the verification hash generated?",
    a: "When a document is uploaded during registration, a SHA-256 hash is generated from its contents. This hash acts as a fingerprint — if the document changes later, the hash will no longer match, which is how tampering is detected. This prototype generates the hash locally; it does not yet run on a live blockchain network.",
  },
  {
    q: "Where do I resolve a Document Issue record?",
    a: "Open the record from the Dashboard's \"Needs Attention\" panel or the Registry Queue's \"Issues\" tab, then use \"Request Correction\" or \"Mark for Review\" from its Registry Detail page.",
  },
  {
    q: "What is the Chain of Title?",
    a: "It's the ownership history of a property — every past registration, transfer, and deed shown in order, each with its own verification hash. It's visible on a record's Registry Detail page whenever prior history exists.",
  },
  {
    q: "Can a registry entry be edited after creation?",
    a: "No. To preserve the integrity of the registry, entries cannot be changed or removed once created. Corrections to a Document Issue are tracked as part of that record's review process instead.",
  },
];

const STEPS = [
  { icon: FilePlus, title: "Create the Registry", text: "File a new property transaction with owner and document details." },
  { icon: ShieldCheck, title: "Generate Digital Proof", text: "A verification hash is created from the uploaded document." },
  { icon: Search, title: "Track & Review", text: "Follow it through the Registry Queue until it's Verified." },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="text-base font-medium text-bhusetu-navy-900">{q}</span>
        <ChevronDown size={16} className={`text-slate-400 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">{a}</p>}
    </div>
  );
}

export default function DepartmentHelp() {
  return (
    <div className="p-8">
      <div className="mb-6 pb-4 border-b border-bhusetu-navy-100">
        <h1 className="text-2xl font-bold text-bhusetu-navy-900 font-heading">Help &amp; Support</h1>
        <p className="text-base text-slate-500 mt-1">Guidance for using the Registry Officer portal.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <Card className="p-5">
            <h2 className="text-base font-semibold text-bhusetu-navy-900 mb-4 flex items-center gap-2">
              <ListChecks size={16} className="text-bhusetu-navy-700" /> How registration works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <div key={title} className="flex flex-col items-start gap-2 p-3 rounded-md bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-bhusetu-navy-900 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</div>
                    <Icon size={15} className="text-bhusetu-navy-700" />
                  </div>
                  <p className="text-sm font-semibold text-bhusetu-navy-900">{title}</p>
                  <p className="text-sm text-slate-500">{text}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="px-5 py-4 border-b border-slate-200 flex items-center gap-2">
              <HelpCircle size={16} className="text-bhusetu-navy-700" />
              <h2 className="text-base font-semibold text-bhusetu-navy-900">Frequently Asked Questions</h2>
            </div>
            <div>
              {FAQS.map((f) => <FaqItem key={f.q} {...f} />)}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="text-base font-semibold text-bhusetu-navy-900 mb-3">Need more help?</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-bhusetu-navy-700 mt-0.5" />
                <div>
                  <p className="text-sm text-bhusetu-navy-900 font-medium">1800-XXX-XXXX</p>
                  <p className="text-sm text-slate-500">Internal IT helpdesk, Mon–Sat 9 AM – 6 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-bhusetu-navy-700 mt-0.5" />
                <div>
                  <p className="text-sm text-bhusetu-navy-900 font-medium">registry-support@bhusetu.example</p>
                  <p className="text-sm text-slate-500">Replies within 1 working day</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-base font-semibold text-bhusetu-navy-900 mb-2">About this prototype</h2>
            <p className="text-sm text-slate-500">
              BhuSetu is a demonstration land registry system. Document hashing and the registry workflow are functional, but this environment does not connect to a live blockchain network — it is built to show how the full verification flow would work in production.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
