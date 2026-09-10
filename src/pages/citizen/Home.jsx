import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  MapPin, FileText, ShieldCheck, Bell, UserCircle2, Download, BadgeCheck,
  ArrowRight, ArrowDown, Eye, Activity, CalendarDays,
  Landmark, IdCard, ClipboardCheck, Megaphone,
  FileStack, Fingerprint, Lock, ShieldAlert, ChevronDown,
  UserCheck, FileWarning,
} from "lucide-react";
import { Card } from "../../components/UI";

const TICKER = [
  "Aadhaar-linked login now available for citizens",
  "Only authorized registrars can create new registry entries",
  "New: download your verified documents using their verification code",
  "Helpline: 1800-XXX-XXXX (Mon–Sat, 9 AM–6 PM)",
];

const SLIDES = [
  {
    title: "Your Land. Your Record. Your Proof.",
    text: "Access verified land records and securely download your registered documents through BhuSetu.",
    buttons: [{ label: "View Land Records", to: "/citizen/records", primary: true }],
    visual: [MapPin, FileText, ShieldCheck],
  },
  {
    title: "Stay Informed About Your Property",
    text: "Receive notifications whenever new records or updates are added by authorized registrars.",
    buttons: [{ label: "View Notifications", action: "notifications", primary: true }],
    visual: [UserCircle2, Bell, FileStack],
  },
  {
    title: "Download Your Verified Documents",
    text: "Once a document is verified by the registrar, securely download it anytime using its verification code.",
    buttons: [{ label: "Download Document", to: "/citizen/records", primary: true }],
    visual: [FileText, Download, BadgeCheck],
  },
];

const NOTICES = [
  { title: "Scheduled Maintenance", date: "05 Sep 2026", text: "The portal will be briefly unavailable for scheduled maintenance between 1 AM and 3 AM." },
  { title: "New Verification Guidelines", date: "28 Aug 2026", text: "Updated guidelines for document verification are now in effect across all registry offices." },
  { title: "Updated Citizen Services", date: "15 Aug 2026", text: "My Land Records now lets you download your verified document using its verification code." },
];

const QUICK_ACCESS = [
  { icon: FileStack, title: "My Land Records", text: "Search properties linked to your account.", cta: "Open Records", to: "/citizen/records", tile: "bg-bhusetu-blue-50 text-bhusetu-blue-700" },
  { icon: Download, title: "Download Documents", text: "Retrieve your verified document using its verification code.", cta: "Download Now", to: "/citizen/records", tile: "bg-bhusetu-green-50 text-bhusetu-green-700" },
  { icon: Bell, title: "Notifications", text: "View recent updates related to your records.", cta: "View Updates", action: "notifications", tile: "bg-bhusetu-gold-50 text-bhusetu-gold-700" },
];

const CAN_DO = [
  { icon: Eye, title: "View", text: "Access records linked to your account." },
  { icon: Download, title: "Download", text: "Download your verified documents." },
  { icon: Activity, title: "Track", text: "Follow record updates." },
  { icon: Bell, title: "Stay Informed", text: "Receive notifications." },
];

const KNOWLEDGE = [
  { icon: Landmark, q: "What is a Land Record?", a: "An official record maintained by the government describing ownership, boundaries and history of a piece of land." },
  { icon: FileText, q: "What is a Sale Deed?", a: "A legal document that records the transfer of property ownership from a seller to a buyer." },
  { icon: IdCard, q: "What is a Khasra Number?", a: "A unique identifier assigned to a property, used to look up and reference its records on BhuSetu." },
  { icon: ClipboardCheck, q: "What is Verification?", a: "The process by which a registrar confirms a document and generates a digital proof that can never be forged." },
];

const RESPONSIBILITIES = [
  { icon: UserCheck, title: "Keep Your Details Updated", text: "Ensure your mobile number on file with the registrar's office is current, so you receive notifications and can log in." },
  { icon: FileWarning, title: "Report Discrepancies", text: "If a record linked to your account looks incorrect, contact your local registration office promptly." },
  { icon: Lock, title: "Protect Your Login", text: "Treat your OTP and account access the same way you would any sensitive government service." },
  { icon: ShieldCheck, title: "Keep Your Documents Safe", text: "Once downloaded, store your verified documents securely for your own records." },
];

const COMPARISON = {
  traditional: ["Physical Documents", "Manual Checking", "Multiple Offices", "Time Consuming"],
  bhusetu: ["Khasra Number", "Verification Code", "Digital Record", "Instant Download"],
};

const TECH = [
  { icon: Fingerprint, title: "Secure Digital Verification", text: "Uses cryptographic document verification." },
  { icon: ShieldAlert, title: "Tamper Detection", text: "Document changes can be detected." },
  { icon: Lock, title: "Controlled Access", text: "Only authorized registrars can create records." },
  { icon: Eye, title: "Transparent Records", text: "Citizens can view and download their verified documents anytime." },
];

function VisualFlow({ icons }) {
  return (
    <div className="flex items-center justify-center gap-3">
      {icons.map((Icon, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
            <Icon size={20} className="text-bhusetu-gold-300" />
          </div>
          {i < icons.length - 1 && <ArrowRight size={14} className="text-bhusetu-navy-400" />}
        </div>
      ))}
    </div>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="text-center mb-8">
      {eyebrow && <p className="text-sm font-bold uppercase tracking-[0.18em] text-bhusetu-blue-600 mb-2">{eyebrow}</p>}
      <h2 className="text-xl sm:text-2xl font-bold text-bhusetu-navy-900 font-heading">{title}</h2>
    </div>
  );
}

export default function CitizenHome() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  const current = SLIDES[slide];

  const handleAction = (b) => {
    if (b.action === "notifications") window.dispatchEvent(new CustomEvent("bhusetu:open-notifications"));
  };

  const handleQuickAction = (item) => {
    if (item.action === "notifications") window.dispatchEvent(new CustomEvent("bhusetu:open-notifications"));
  };

  return (
    <div>
      {/* Moving notice bar */}
      <div className="bg-bhusetu-gold-50 border-b border-bhusetu-gold-200 overflow-hidden">
        <div className="max-w-6xl mx-auto flex items-center gap-3 px-6 py-2">
          <span className="flex items-center gap-1.5 text-sm font-bold text-bhusetu-gold-800 uppercase tracking-wide flex-shrink-0">
            <Megaphone size={14} /> Updates
          </span>
          <div className="flex-1 overflow-hidden whitespace-nowrap">
            <div className="inline-flex animate-marquee">
              {[...TICKER, ...TICKER].map((t, i) => (
                <span key={i} className="text-sm text-bhusetu-gold-800 mx-6">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 5 — Hero Carousel */}
      <div className="relative bg-gradient-to-br from-bhusetu-navy-900 to-bhusetu-navy-800 text-white overflow-hidden">
        <div className="max-w-4xl mx-auto px-8 py-16 text-center">
          <h1 className="text-2xl sm:text-4xl font-bold font-heading mb-4">{current.title}</h1>
          <p className="text-bhusetu-navy-100 text-base sm:text-lg max-w-2xl mx-auto mb-8">{current.text}</p>

          <VisualFlow icons={current.visual} />

          <div className="flex items-center justify-center gap-3 mt-9 flex-wrap">
            {current.buttons.map((b) =>
              b.to ? (
                <NavLink
                  key={b.label}
                  to={b.to}
                  className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-base rounded-full transition-colors shadow-sm bg-bhusetu-gold-500 hover:bg-bhusetu-gold-600 text-bhusetu-navy-950"
                >
                  {b.label} <ArrowRight size={15} />
                </NavLink>
              ) : (
                <button
                  key={b.label}
                  onClick={() => handleAction(b)}
                  className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-base rounded-full transition-colors shadow-sm bg-bhusetu-gold-500 hover:bg-bhusetu-gold-600 text-bhusetu-navy-950"
                >
                  {b.label} <ArrowRight size={15} />
                </button>
              )
            )}
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-9">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`h-1.5 rounded-full transition-all ${i === slide ? "w-6 bg-bhusetu-gold-400" : "w-1.5 bg-bhusetu-navy-600"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Section 6 — Important Notices */}
      <div className="max-w-6xl mx-auto px-8 py-12">
        <SectionHeading title="Important Notices &amp; Updates" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {NOTICES.map((n) => (
            <Card key={n.title} className="p-5">
              <div className="flex items-center gap-1.5 text-sm text-slate-400 font-mono mb-2">
                <CalendarDays size={12} /> {n.date}
              </div>
              <p className="text-base font-semibold text-bhusetu-navy-900 mb-1.5">{n.title}</p>
              <p className="text-sm text-slate-500 mb-3 leading-relaxed">{n.text}</p>
              <span className="text-sm font-semibold text-bhusetu-blue-700">Read More →</span>
            </Card>
          ))}
        </div>
      </div>

      {/* Section 7 — Quick Access Services (exactly 3) */}
      <div className="max-w-6xl mx-auto px-8 pb-12">
        <SectionHeading title="Quick Access Services" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {QUICK_ACCESS.map((item) => {
            const { icon: Icon, title, text, cta, tile } = item;
            return (
              <Card key={title} className="p-5 flex flex-col">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${tile}`}>
                  <Icon size={20} />
                </div>
                <p className="text-base font-bold text-bhusetu-navy-900 mb-1.5">{title}</p>
                <p className="text-sm text-slate-500 flex-1 mb-4">{text}</p>
                {item.to ? (
                  <NavLink to={item.to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-bhusetu-blue-700 hover:underline">
                    {cta} <ArrowRight size={12} />
                  </NavLink>
                ) : (
                  <button onClick={() => handleQuickAction(item)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-bhusetu-blue-700 hover:underline">
                    {cta} <ArrowRight size={12} />
                  </button>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      {/* Section 8 — What Can You Do With BhuSetu */}
      <div className="bg-white border-y border-bhusetu-navy-100">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <SectionHeading title="What Can You Do With BhuSetu?" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CAN_DO.map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center p-4">
                <div className="w-12 h-12 rounded-full bg-bhusetu-navy-50 flex items-center justify-center mx-auto mb-3">
                  <Icon size={20} className="text-bhusetu-navy-700" />
                </div>
                <p className="text-base font-bold text-bhusetu-navy-900 mb-1">{title}</p>
                <p className="text-sm text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About BhuSetu */}
      <div id="about" className="max-w-4xl mx-auto px-8 py-12 scroll-mt-24 text-center">
        <SectionHeading title="About BhuSetu" />
        <p className="text-base text-slate-600 leading-relaxed">
          BhuSetu — <em>a digital bridge between citizens and verified land records</em> — lets you view records linked to your
          property and download your documents once they've been verified by the registrar, while staying informed the moment
          anything changes. Only authorized registrars, working from a separate Department Portal, can create or update registry
          entries — this keeps the record trustworthy while keeping it fully transparent to you.
        </p>
      </div>

      {/* Section 10 — Understanding Land Records */}
      <div id="knowledge" className="bg-white border-y border-bhusetu-navy-100 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <SectionHeading eyebrow="Knowledge Centre" title="Understanding Land Records" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {KNOWLEDGE.map(({ icon: Icon, q, a }) => (
              <Card key={q} className="p-4">
                <Icon size={18} className="text-bhusetu-blue-700 mb-2.5" />
                <p className="text-sm font-bold text-bhusetu-navy-900 mb-1.5">{q}</p>
                <p className="text-sm text-slate-500 leading-relaxed">{a}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Citizen Responsibilities */}
      <div id="responsibilities" className="max-w-6xl mx-auto px-8 py-12 scroll-mt-24">
        <SectionHeading title="Citizen Responsibilities" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RESPONSIBILITIES.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="p-4">
              <Icon size={18} className="text-bhusetu-green-700 mb-2.5" />
              <p className="text-sm font-bold text-bhusetu-navy-900 mb-1.5">{title}</p>
              <p className="text-sm text-slate-500 leading-relaxed">{text}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Section 11 — Why BhuSetu */}
      <div className="bg-white border-y border-bhusetu-navy-100">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <SectionHeading title="Why BhuSetu?" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="p-6 border-maroon-100">
              <p className="text-sm font-bold text-maroon-700 uppercase tracking-wide mb-4">Traditional Verification</p>
              <div className="space-y-2">
                {COMPARISON.traditional.map((t, i) => (
                  <div key={t}>
                    <div className="px-3 py-2.5 rounded-md bg-maroon-50 text-maroon-800 text-sm font-medium text-center">{t}</div>
                    {i < COMPARISON.traditional.length - 1 && <ArrowDown size={13} className="text-maroon-300 mx-auto my-1" />}
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-6 border-bhusetu-green-100">
              <p className="text-sm font-bold text-bhusetu-green-700 uppercase tracking-wide mb-4">BhuSetu</p>
              <div className="space-y-2">
                {COMPARISON.bhusetu.map((t, i) => (
                  <div key={t}>
                    <div className="px-3 py-2.5 rounded-md bg-bhusetu-green-50 text-bhusetu-green-800 text-sm font-medium text-center">{t}</div>
                    {i < COMPARISON.bhusetu.length - 1 && <ArrowDown size={13} className="text-bhusetu-green-300 mx-auto my-1" />}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Section 12 — Technology & Security */}
      <div className="bg-bhusetu-navy-900 text-white">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <div className="text-center mb-8">
            <h2 className="text-xl sm:text-2xl font-bold font-heading">Technology &amp; Security</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TECH.map(({ icon: Icon, title, text }) => (
              <div key={title} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <Icon size={18} className="text-bhusetu-gold-300 mb-2.5" />
                <p className="text-sm font-bold text-white mb-1">{title}</p>
                <p className="text-sm text-bhusetu-navy-200 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 13 — FAQ teaser (no accordion, just a link) */}
      <div className="max-w-3xl mx-auto px-8 py-12 text-center">
        <SectionHeading title="Have a Question?" />
        <p className="text-base text-slate-600 mb-6">Find answers to common questions about BhuSetu, land records, and downloading your documents.</p>
        <NavLink
          to="/citizen/help"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-bhusetu-navy-900 hover:bg-bhusetu-navy-800 text-white font-semibold text-sm rounded-full transition-colors"
        >
          View All FAQs <ArrowRight size={14} />
        </NavLink>
      </div>
    </div>
  );
}
