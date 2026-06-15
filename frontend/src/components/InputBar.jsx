import { useState } from "react";

export default function InputBar({ onSend, loading }) {
  const [text, setText] = useState("");

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function submit() {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <div style={styles.bar}>
      <textarea
        style={styles.input}
        placeholder="Share whatever's on your mind..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKey}
        rows={2}
        disabled={loading}
      />
      <button style={styles.btn} onClick={submit} disabled={loading || !text.trim()}>
        Send
      </button>
    </div>
  );
}

const styles = {
  bar: {
    display: "flex",
    gap: 10,
    padding: "14px 20px",
    borderTop: "1px solid #f0e0d0",
    background: "#fff8f1",
    alignItems: "flex-end",
  },
  input: {
    flex: 1,
    resize: "none",
    border: "1px solid #e0c8b0",
    borderRadius: 12,
    padding: "10px 14px",
    fontSize: 15,
    fontFamily: "Georgia, serif",
    background: "#fffaf4",
    color: "#3d2f2f",
    outline: "none",
    lineHeight: 1.5,
  },
  btn: {
    padding: "10px 20px",
    background: "#6b4c3b",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontSize: 15,
    cursor: "pointer",
    fontFamily: "Georgia, serif",
  },
};
