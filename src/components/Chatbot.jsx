import React, { useState } from "react";
import { dummyMessages } from "../data/dummyData";

export default function Chatbot() {
  const [messages, setMessages] = useState(dummyMessages);
  const [input, setInput] = useState("");
  const [lang, setLang] = useState("hi");

  function generateBotReply(text) {
    const lower = text.toLowerCase();
    if (lower.includes("fever") || lower.includes("bukhar")) {
      return "Agar bukhar 3 din se zyada ho ya 102°F se upar ho — doctor se milen. Pehle rest aur hydration rakhein.";
    }
    if (lower.includes("flood") || lower.includes("barish")) {
      return "Flood steps: Move to higher ground, avoid standing water, keep mobile charged, follow local authorities.";
    }
    return "Samajh gaya — kripya thoda aur detail dein (age, symptoms, duration). Ye prototype response hai.";
  }

  function handleSend(e) {
    e?.preventDefault();
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), from: "user", text: input };
    setMessages((m) => [...m, userMsg]);
    const reply = generateBotReply(input);
    setInput("");
    setTimeout(() => {
      const botMsg = { id: Date.now() + 1, from: "bot", text: reply };
      setMessages((m) => [...m, botMsg]);
    }, 700);
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow-sm">
      <header className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Chatbot (demo)</h2>
        <div className="flex items-center gap-2">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="border rounded px-2 py-1"
          >
            <option value="hi">Hindi</option>
            <option value="en">English</option>
            <option value="mr">Marathi</option>
          </select>
          <button className="text-xs text-slate-500">
            WhatsApp/SMS (coming)
          </button>
        </div>
      </header>

      <div className="h-72 overflow-y-auto border rounded p-3 mb-3 bg-slate-50">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`mb-3 max-w-[80%] ${
              m.from === "bot" ? "text-left" : "ml-auto text-right"
            }`}
          >
            <div
              className={`${
                m.from === "bot"
                  ? "bg-white border"
                  : "bg-emerald-600 text-white"
              } p-3 rounded`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type message (e.g. 'I have fever')"
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-emerald-600 text-white rounded"
        >
          Send
        </button>
      </form>
    </div>
  );
}
