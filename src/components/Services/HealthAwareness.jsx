import React from "react";
import { dummyAwareness } from "../../data/dummyData";

export default function HealthAwareness() {
  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold mb-2">Health Awareness</h3>
      <ul className="space-y-2">
        {dummyAwareness.map((a) => (
          <li key={a.id} className="border p-3 rounded">
            <strong>{a.title}</strong>
            <div className="text-sm text-slate-600 mt-1">{a.content}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
