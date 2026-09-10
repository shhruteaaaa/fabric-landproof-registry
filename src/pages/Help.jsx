import { useState } from "react";
import { HelpCircle, ChevronDown, Phone, Mail, FileText, Download, Search, ListChecks } from "lucide-react";
import { PageHeader, Card } from "../components/UI";

const FAQS = [
  {
    q: "What is BhuSetu?",
    a: "BhuSetu is a digital portal that lets you view your land records and download your documents once they've been verified against the official registry — a secure, permanent record so you can prove later that you had this exact document, and it hasn't been changed since.",
  },
  {
    q: "Who can add a document to the registry?",
    a: "Only authorized registrars and revenue office staff, working from the separate Department Portal, can create a new registry entry. Citizens cannot create entries themselves — this keeps the record trustworthy. Once a registrar files your document, you can track it under \"My Land Records\".",
  },
  {
    q: "What is a Verification Code?",
    a: "It's a unique code created automatically from your document when a registrar files it. If even one letter of the document changes later, the code changes too — so it's used to prove your document is exactly the same as when it was registered.",
  },
  {
    q: "How do I download my document?",
    a: "Go to \"My Land Records\", search for your property by location or Khasra Number, then use its verification code in the \"Download Your Document\" box to retrieve it.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. Once a registry entry is created, it cannot be edited or deleted — not even by us. This protects you against someone quietly altering land records later.",
  },
  {
    q: "How long does verification take?",
    a: "New entries typically move from \"Submitted\" to \"Under Review\" to \"Verified\" within a few working days, similar to other government document processes.",
  },
  {
    q: "Who can see my land records?",
    a: "You and authorised department officials can view full submission details for your records.",
  },
];

const STEPS = [
  { icon: FileText, title: "Registrar Files It", text: "A registrar creates the entry from the Department Portal." },
  { icon: ListChecks, title: "You Track It", text: "Check its status anytime under \"My Land Records\"." },
  { icon: Download, title: "You Download It", text: "Once verified, download your document using its verification code." },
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

export default function Help() {
  return (
    <div className="p-8">
      <PageHeader title="Help &amp; Frequently Asked Questions" subtitle="Everything you need to know to use BhuSetu" />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <Card className="p-5">
            <h2 className="text-base font-semibold text-bhusetu-navy-900 mb-4 flex items-center gap-2">
              <ListChecks size={16} className="text-bhusetu-navy-700" /> How this portal works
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
                  <p className="text-sm text-slate-500">Mon–Sat, 9 AM – 6 PM (toll-free)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-bhusetu-navy-700 mt-0.5" />
                <div>
                  <p className="text-sm text-bhusetu-navy-900 font-medium">support@bhusetu.example</p>
                  <p className="text-sm text-slate-500">Replies within 2 working days</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-base font-semibold text-bhusetu-navy-900 mb-2 flex items-center gap-2">
              <Search size={15} className="text-bhusetu-navy-700" /> Can't find your document?
            </h2>
            <p className="text-sm text-slate-500">
              Make sure you're searching with the exact location or Khasra Number used when it was registered. If you've lost your verification code, visit your nearest registration office with valid ID proof.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
