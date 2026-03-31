import { useState, useRef, useEffect } from "react";
import useStore from "../store/useStore";

function formatDateTime(ts: number) {
  return new Date(ts).toLocaleString();
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const notifications = useStore((s) => s.notifications);
  const markAllRead = useStore((s) => s.markAllRead);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // ⏱ last 24 hours filter
  const recentNotifications = notifications.filter(
    (n) => Date.now() - n.createdAt < 24 * 60 * 60 * 1000
  );

  // ❌ close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* 🔔 Bell Button */}
      <div className="relative">
        <button
          onClick={() => {
            setOpen((o) => !o);
            markAllRead();
          }}
          className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          🔔

          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* 📋 Notification Panel (FIXED RIGHT) */}
      {open && (
        <div
          ref={ref}
          className="
            fixed top-16 md:left-auto left-[20%]
            w-60 max-w-[90vw]
            bg-gray-300 dark:bg-gray-900
            border border-gray-200 dark:border-gray-700
            shadow-2xl rounded-xl
            z-9999
            animate-fadeIn
          "
        >
          <div className="p-3 font-semibold border-b text-gray-900 dark:text-white flex justify-between">
            Notifications
            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          {recentNotifications.length === 0 ? (
            <div className="p-4 text-sm text-gray-500 text-center">
              No new notifications in last 24 hours
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto">
              {recentNotifications.map((n) => (
                <div
                  key={n.id}
                  className="p-3 border-b text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {n.title}
                    </p>

                    <span className="text-xs text-gray-400 whitespace-nowrap">
                      {formatDateTime(n.createdAt)}
                    </span>
                  </div>

                  <p className="text-gray-500 mt-1">{n.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}