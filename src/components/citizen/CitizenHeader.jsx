import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Bell, UserCircle2, Accessibility, Globe2, Phone, HelpCircle as HelpIcon } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import CitizenLoginCard from "./CitizenLoginCard";
import CitizenProfileCard from "./CitizenProfileCard";
import CitizenNotificationsCard from "./CitizenNotificationsCard";
import bhusetuMark from "../../assets/bhusetu-mark.png";

function Seal() {
  return (
    <div className="relative w-10 h-10 flex-shrink-0">
      <div className="absolute inset-0 rounded-full seal-ring p-[2px]">
        <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
          <img src={bhusetuMark} alt="BhuSetu" className="w-[85%] h-[85%] object-contain" />
        </div>
      </div>
    </div>
  );
}

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/citizen/records", label: "My Land Records" },
  { to: "/citizen/help", label: "Help & FAQ" },
];

export default function CitizenHeader() {
  const { user } = useAuth();
  const [unread, setUnread] = useState(2); // sample-data default so the dot is visible before login
  const [openPanel, setOpenPanel] = useState(null); // null | "login" | "profile" | "notifications"
  const panelRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => { if (panelRef.current && !panelRef.current.contains(e.target)) setOpenPanel(null); };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    const openNotifs = () => setOpenPanel("notifications");
    const openLogin = () => setOpenPanel((p) => (p ? p : "login"));
    window.addEventListener("bhusetu:open-notifications", openNotifs);
    window.addEventListener("bhusetu:open-login", openLogin);
    return () => {
      window.removeEventListener("bhusetu:open-notifications", openNotifs);
      window.removeEventListener("bhusetu:open-login", openLogin);
    };
  }, []);

  useEffect(() => {
    if (!user?.token) return;
    const load = () => {
      fetch("http://localhost:5050/api/notifications", { headers: { Authorization: `Bearer ${user.token}` } })
        .then((r) => r.json())
        .then((d) => {
          if (!d.success) return;
          // Fall back to the same sample count CitizenNotificationsCard shows when there's no real data yet.
          setUnread(d.notifications.length > 0 ? d.notifications.filter((n) => !n.read).length : 2);
        })
        .catch(() => {});
    };
    load();
    const t = setInterval(load, 15000);
    return () => clearInterval(t);
  }, [user]);

  // Closing a login popup successfully logs the user in — no manual close-then-reset needed.
  useEffect(() => { if (user) setOpenPanel(null); }, [user]);

  return (
    <header className="flex-shrink-0 bg-white border-b border-bhusetu-navy-100 sticky top-0 z-30">
      {/* Section 1 — Top Government Bar */}
      <div className="flex items-center justify-between px-6 py-1.5 bg-bhusetu-navy-900 text-bhusetu-navy-200 text-sm tracking-wide">
        <span className="truncate">
          Government of India (Demo) <span className="text-bhusetu-navy-400 mx-1.5">·</span> Digital Land Records &amp; Verification Portal
        </span>
        <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
          <button type="button" className="flex items-center gap-1 hover:text-white transition-colors"><Accessibility size={12} /> Accessibility</button>
          <button type="button" className="flex items-center gap-1 hover:text-white transition-colors"><Globe2 size={12} /> Language</button>
          <button type="button" className="flex items-center gap-1 hover:text-white transition-colors"><Phone size={12} /> Contact</button>
          <button type="button" className="flex items-center gap-1 hover:text-white transition-colors"><HelpIcon size={12} /> Help</button>
        </div>
      </div>

      {/* Section 2 — Main Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3">
        <NavLink to="/" className="flex items-center gap-3 text-left">
          <Seal />
          <div>
            <h1 className="text-xl leading-tight font-bold text-bhusetu-navy-900 font-heading">BhuSetu</h1>
            <p className="text-xs text-slate-500 leading-tight">Digital Land Records &amp; Verification Portal</p>
          </div>
        </NavLink>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-base font-medium transition-colors ${
                  isActive ? "bg-bhusetu-blue-50 text-bhusetu-blue-700" : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3" ref={panelRef}>
          <div className="relative">
            <button
              onClick={() => setOpenPanel((p) => (p === "notifications" ? null : "notifications"))}
              className={`relative p-2 rounded-full transition-colors ${openPanel === "notifications" ? "bg-bhusetu-blue-50 text-bhusetu-blue-700" : "text-slate-500 hover:bg-slate-50"}`}
              title="Notifications"
            >
              <Bell size={19} />
              {unread > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
            </button>
            {openPanel === "notifications" && (
              <div className="absolute top-full right-0 mt-2 z-50">
                <CitizenNotificationsCard onClose={() => setOpenPanel(null)} />
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setOpenPanel((p) => (p === (user ? "profile" : "login") ? null : (user ? "profile" : "login")))}
              className={`p-1.5 rounded-full transition-colors ${openPanel === "profile" || openPanel === "login" ? "bg-bhusetu-blue-50" : "hover:bg-slate-50"}`}
              title={user ? "Your profile" : "Login / Register"}
            >
              <UserCircle2 size={26} className={user ? "text-bhusetu-navy-700" : "text-bhusetu-navy-400"} />
            </button>
            {openPanel === "login" && (
              <div className="absolute top-full right-0 mt-2 z-50">
                <CitizenLoginCard onClose={() => setOpenPanel(null)} />
              </div>
            )}
            {openPanel === "profile" && (
              <div className="absolute top-full right-0 mt-2 z-50">
                <CitizenProfileCard onClose={() => setOpenPanel(null)} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="h-[3px] w-full bg-gradient-to-r from-bhusetu-navy-900 via-bhusetu-gold-500 to-bhusetu-blue-600" />
    </header>
  );
}
