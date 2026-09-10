import { useEffect, useState } from "react";
import { Bell, FilePlus2, RefreshCcw } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Card } from "./UI";

function timeAgo(iso) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default function NotificationsFeed({ limit, showViewAll, onViewAll }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    if (!user?.token) return;
    fetch("http://localhost:5050/api/notifications", {
      headers: { Authorization: `Bearer ${user.token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setNotifications(data.notifications);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(load, [user]);

  const markRead = async (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    try {
      await fetch(`http://localhost:5050/api/notifications/${id}/read`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${user.token}` },
      });
    } catch {
      // best-effort; local state already updated
    }
  };

  const list = limit ? notifications.slice(0, limit) : notifications;
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <Card className="overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell size={15} className="text-navy-700" />
          <h2 className="text-sm font-semibold text-navy-900">Notifications</h2>
          {unreadCount > 0 && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-brand-500 text-white">{unreadCount} new</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={load} className="text-slate-400 hover:text-navy-700 transition-colors" title="Refresh">
            <RefreshCcw size={13} />
          </button>
          {showViewAll && (
            <button onClick={onViewAll} className="text-xs font-semibold text-navy-700 hover:underline">View All</button>
          )}
        </div>
      </div>

      {loading ? (
        <p className="px-5 py-8 text-center text-xs text-slate-400">Loading…</p>
      ) : list.length === 0 ? (
        <p className="px-5 py-10 text-center text-xs text-slate-400">No notifications yet. You'll see updates here the moment anything changes.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {list.map((n) => (
            <button
              key={n.id}
              onClick={() => !n.read && markRead(n.id)}
              className={`w-full flex items-start gap-3 px-5 py-3.5 text-left transition-colors ${n.read ? "hover:bg-slate-50" : "bg-brand-50/60 hover:bg-brand-50"}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${n.type === "new_entry" ? "bg-navy-100 text-navy-700" : "bg-amber-100 text-amber-700"}`}>
                <FilePlus2 size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs leading-relaxed ${n.read ? "text-slate-600" : "text-navy-900 font-medium"}`}>{n.message}</p>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">{n.landID} · {timeAgo(n.createdAt)}</p>
              </div>
              {!n.read && <span className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0 mt-1.5" />}
            </button>
          ))}
        </div>
      )}
    </Card>
  );
}
