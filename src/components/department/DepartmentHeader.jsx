import { useEffect, useRef, useState } from "react";
import { Bell, CheckCheck, FileCheck2, AlertTriangle, CalendarClock, FilePlus2 } from "lucide-react";

const SAMPLE_NOTIFICATIONS = [
  { id: 1, icon: FileCheck2, tone: "green", message: "Registry KH-1042/A is now Verified", time: "12 min ago", read: false },
  { id: 2, icon: AlertTriangle, tone: "red", message: "Document issue reported for KH-3311/C", time: "48 min ago", read: false },
  { id: 3, icon: CalendarClock, tone: "gold", message: "Registration KH-4410/D is scheduled for today", time: "2 hrs ago", read: false },
  { id: 4, icon: FilePlus2, tone: "blue", message: "New registry entry created for Whitefield property", time: "5 hrs ago", read: true },
];

const TONE_CLASSES = {
  green: "bg-bhusetu-green-100 text-bhusetu-green-700",
  red: "bg-red-100 text-red-700",
  gold: "bg-bhusetu-gold-100 text-bhusetu-gold-700",
  blue: "bg-bhusetu-blue-100 text-bhusetu-blue-700",
};

export default function DepartmentHeader() {
  const [notifications, setNotifications] = useState(SAMPLE_NOTIFICATIONS);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const unread = notifications.filter((n) => !n.read).length;
  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <header className="flex-shrink-0 bg-white border-b border-bhusetu-navy-100 px-6 py-3 flex items-center justify-end sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-bhusetu-green-50 border border-bhusetu-green-200">
          <span className="w-1.5 h-1.5 rounded-full bg-bhusetu-green-500 animate-pulse" />
          <span className="text-sm font-medium text-bhusetu-green-700">System Status: Operational</span>
        </div>

        <div className="relative" ref={ref}>
          <button
            onClick={() => setOpen((o) => !o)}
            className={`relative p-2 rounded-full transition-colors ${open ? "bg-bhusetu-blue-50 text-bhusetu-blue-700" : "text-slate-500 hover:bg-slate-50"}`}
            title="Notifications"
          >
            <Bell size={19} />
            {unread > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>

          {open && (
            <div className="absolute top-full right-0 mt-2 w-[24rem] max-w-[92vw] bg-white border border-bhusetu-navy-100 rounded-2xl shadow-xl overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-bhusetu-navy-100 bg-bhusetu-navy-50">
                <h2 className="text-base font-bold text-bhusetu-navy-900">Notifications</h2>
                <button onClick={markAllRead} className="flex items-center gap-1 text-xs font-semibold text-bhusetu-blue-700 hover:underline">
                  <CheckCheck size={13} /> Mark all as read
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
                {notifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <button
                      key={n.id}
                      onClick={() => setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
                      className={`w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors ${n.read ? "hover:bg-slate-50" : "bg-bhusetu-blue-50/60 hover:bg-bhusetu-blue-50"}`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${TONE_CLASSES[n.tone]}`}>
                        <Icon size={14} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm leading-relaxed ${n.read ? "text-slate-600" : "text-bhusetu-navy-900 font-medium"}`}>{n.message}</p>
                        <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                      </div>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-bhusetu-gold-500 flex-shrink-0 mt-1.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
