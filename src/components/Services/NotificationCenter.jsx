import React, { useState } from "react";
import { dummyAlerts } from "../../data/dummyData";

export default function NotificationCenter() {
  const [alerts, setAlerts] = useState(dummyAlerts);

  function markRead(id) {
    setAlerts((a) => a.map((x) => (x.id === id ? { ...x, read: true } : x)));
  }

  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold mb-2">Notifications</h3>
      <div className="space-y-2">
        {alerts.map((a) => (
          <div
            key={a.id}
            className={`p-3 border rounded ${
              a.read ? "bg-slate-50" : "bg-white"
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <strong>{a.title}</strong>
                <div className="text-sm text-slate-600">{a.message}</div>
              </div>
              {!a.read && (
                <button
                  onClick={() => markRead(a.id)}
                  className="text-sm text-emerald-600"
                >
                  Mark read
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
