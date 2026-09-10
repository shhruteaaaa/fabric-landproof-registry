import { useEffect, useState } from "react";
import { Bell, FilePlus2, RefreshCcw as RefreshIcon, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const SAMPLE_NOTIFICATIONS = [
  { id: "sample-1", type: "new_entry", landID: "LAND100", message: "A new Sale Deed was registered for your property LAND100", read: false, createdAt: new Date(Date.now() - 20 * 60000).toISOString() },
  { id: "sample-2", type: "status_change", landID: "LAND100", message: "Your property LAND100 status changed to Verified", read: false, createdAt: new Date(Date.now() - 3 * 3600000).toISOString() },
  { id: "sample-3", type: "new_entry", landID: "LAND200", message: "A new Ownership Deed was registered for your property LAND200", read: true, createdAt: new Date(Date.now() - 2 * 86400000).toISOString() },
];

function timeAgo(iso) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function CitizenNotificationsCard({ onClose }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(SAMPLE_NOTIFICATIONS);
  const [usingSample, setUsingSample] = useState(true);

  useEffect(() => {
    if (!user?.token) { setNotifications(SAMPLE_NOTIFICATIONS); setUsingSample(true); return; }
    fetch("http://localhost:5050/api/notifications", { headers: { Authorization: `Bearer ${user.token}` } })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.notifications.length > 0) {
          setNotifications(data.notifications);
          setUsingSample(false);
        } else {
          setNotifications(SAMPLE_NOTIFICATIONS);
          setUsingSample(true);
        }
      })
      .catch(() => { setNotifications(SAMPLE_NOTIFICATIONS); setUsingSample(true); });
  }, [user]);

  const markRead = async (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    if (usingSample || !user?.token) return;
    try {
      await fetch(`http://localhost:5050/api/notifications/${id}/read`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${user.token}` },
      });
    } catch {
      // best-effort; local state already updated
    }
  };

  return (
    <div className="w-[24rem] max-w-[92vw] bg-white border border-bhusetu-navy-100 rounded-2xl shadow-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-bhusetu-navy-100 bg-bhusetu-navy-50">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-bhusetu-navy-700" />
          <h2 className="text-base font-bold text-bhusetu-navy-900">Notifications</h2>
        </div>
        <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:text-bhusetu-navy-700 hover:bg-white transition-colors">
          <X size={16} />
        </button>
      </div>

      {usingSample && (
        <p className="px-4 py-1.5 text-[11px] text-bhusetu-gold-800 bg-bhusetu-gold-50 border-b border-bhusetu-gold-100">
          Sample notifications shown for demonstration.
        </p>
      )}

      <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
        {notifications.map((n) => (
          <button
            key={n.id}
            onClick={() => !n.read && markRead(n.id)}
            className={`w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors ${n.read ? "hover:bg-slate-50" : "bg-bhusetu-blue-50/60 hover:bg-bhusetu-blue-50"}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${n.type === "new_entry" ? "bg-bhusetu-blue-100 text-bhusetu-blue-700" : "bg-bhusetu-gold-100 text-bhusetu-gold-700"}`}>
              {n.type === "new_entry" ? <FilePlus2 size={14} /> : <RefreshIcon size={14} />}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm leading-relaxed ${n.read ? "text-slate-600" : "text-bhusetu-navy-900 font-medium"}`}>{n.message}</p>
              <p className="text-xs text-slate-400 mt-1 font-mono">{n.landID} · {timeAgo(n.createdAt)}</p>
            </div>
            {!n.read && <span className="w-2 h-2 rounded-full bg-bhusetu-gold-500 flex-shrink-0 mt-1.5" />}
          </button>
        ))}
      </div>
    </div>
  );
}
