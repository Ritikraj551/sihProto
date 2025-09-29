import React from "react";

export default function WhatsAppInfo() {
  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <h4 className="font-semibold">WhatsApp / SMS availability (prototype)</h4>
      <p className="text-sm text-slate-600">
        In the full product we will allow users to interact with Sakhi via
        WhatsApp and SMS: send symptoms, receive risk guidance, and get
        location-based disaster alerts. For the prototype, interactions are
        simulated inside this web demo. When integrating, we will connect to
        official WhatsApp Business API or SMS gateways (e.g., Twilio) and
        government health APIs for verified content.
      </p>
    </div>
  );
}
