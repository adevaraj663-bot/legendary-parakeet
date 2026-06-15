import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import InputBar from "./components/InputBar";

const WELCOME = {
  role: "assistant",
  content:
    "Hey, I'm glad you're here. This is your space — no pressure, no judgment. Whenever you're ready, share whatever's on your mind. It can be anything from your day, a feeling, a thought that won't leave you alone. I'm here to listen. 🌿",
};

export default function App() {
  const [messages, setMessages] = useState([WELCOME]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(text) {
    const userMsg = { role: "user", content: text };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setLoading(true);

    try {
      const backendUrl = import.meta.env.VITE_API_URL || "http://localhost:5005";
      const res = await fetch(`${backendUrl}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated }),
      });
      const data = await res.json();
      setMessages([...updated, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([
        ...updated,
        { role: "assistant", content: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.shell}>
      <div style={styles.header}>🌿 The Daily Mind-Dump</div>
      <ChatWindow messages={messages} loading={loading} />
      <InputBar onSend={sendMessage} loading={loading} />
    </div>
  );
}

const styles = {
  shell: {
    width: "100%",
    maxWidth: 680,
    height: "90vh",
    display: "flex",
    flexDirection: "column",
    background: "#fffaf4",
    borderRadius: 16,
    boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
  header: {
    padding: "16px 24px",
    fontSize: 18,
    fontWeight: "bold",
    color: "#6b4c3b",
    borderBottom: "1px solid #f0e0d0",
    background: "#fff8f1",
  },
};
