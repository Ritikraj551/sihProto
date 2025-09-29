import React, { useState } from "react";

const STEPS = {
  Flood: [
    "Move to higher ground",
    "Avoid walking or driving through flood waters",
    "Turn off electricity if safe",
  ],
  Fire: [
    "Evacuate the area quickly",
    "Stop, Drop, and Roll if clothing on fire",
    "Call emergency services",
  ],
  Accident: [
    "Call for help and emergency services",
    "If trained, provide first-aid",
    "Do not move seriously injured unless there is danger",
  ],
};

export default function DisasterSupport() {
  const [type, setType] = useState("Flood");
  const [location, setLocation] = useState("");
  const [steps, setSteps] = useState([]);

  function handleGet() {
    setSteps(STEPS[type] || ["Follow local guidance"]);
  }

  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold mb-2">Disaster Support</h3>
      <p className="text-sm text-slate-500 mb-3">
        Choose event and enter approximate location to get instant safety steps.
      </p>

      <div className="flex gap-2 mb-3">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option>Flood</option>
          <option>Fire</option>
          <option>Accident</option>
        </select>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Enter village/block"
          className="border rounded px-2 py-1 flex-1"
        />
        <button
          onClick={handleGet}
          className="px-3 py-1 bg-emerald-600 text-white rounded"
        >
          Get Steps
        </button>
      </div>

      {steps.length > 0 && (
        <div className="mt-2">
          <h4 className="font-medium">
            Immediate Steps for {type} near {location || "your area"}
          </h4>
          <ol className="list-decimal ml-6 mt-2 text-sm">
            {steps.map((s, i) => (
              <li key={i} className="mb-1">
                {s}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
