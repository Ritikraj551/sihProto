import React, { useContext } from "react";
import AuthContext from "./Auth/AuthContext";

export default function Account() {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow-sm">
      <h2 className="text-xl font-semibold mb-3">My Account</h2>
      {user ? (
        <div>
          <div className="mb-2">
            <strong>Name:</strong> {user.name}
          </div>
          <div className="mb-2">
            <strong>Email:</strong> {user.email}
          </div>
          <div className="mb-4">
            <strong>Preferences:</strong>
          </div>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Receive SMS updates
          </label>
          <label className="flex items-center gap-2 mt-2">
            <input type="checkbox" /> Receive WhatsApp alerts
          </label>
        </div>
      ) : (
        <div>Please login to view account details.</div>
      )}
    </div>
  );
}
