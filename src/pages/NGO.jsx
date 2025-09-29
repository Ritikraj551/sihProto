import React from "react";
import { dummyIncidents } from "../data/dummyData";

export default function NGO() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">NGO Dashboard (demo)</h2>
      <div className="bg-white p-4 rounded shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Type</th>
              <th>Location</th>
              <th>Severity</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {dummyIncidents.map((i) => (
              <tr key={i.id} className="border-b hover:bg-slate-50">
                <td className="py-2">{i.type}</td>
                <td>{i.location}</td>
                <td>{i.severity}</td>
                <td>{i.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
