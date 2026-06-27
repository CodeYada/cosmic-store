

"use client";

import { useState } from "react";

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [reply, setReply] = useState("");

  const askAI = async () => {
    const res = await fetch("/api/ai", {
      method: "POST",
      body: JSON.stringify({ message: msg }),
    });

    const data = await res.json();
    setReply(data.reply);
  };

  return (
    <>
      {/* FLOAT BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          padding: 15,
          borderRadius: "50%",
          background: "linear-gradient(90deg,#7c3aed,#22d3ee)",
          border: "none",
        }}
      >
        🤖
      </button>

      {/* CHAT BOX */}
      {open && (
        <div className="glass"
          style={{
            position: "fixed",
            bottom: 80,
            right: 20,
            width: 260,
            padding: 15,
          }}
        >
          <h4>AI Assistant</h4>

          <input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Ask about products..."
            style={{ width: "100%", padding: 8 }}
          />

          <button onClick={askAI} style={{ marginTop: 10 }}>
            Ask
          </button>

          <p style={{ marginTop: 10 }}>{reply}</p>
        </div>
      )}
    </>
  );
}
