export default function MessageBubble({ role, content }) {
  const isUser = role === "user";
  return (
    <div style={{ ...styles.row, justifyContent: isUser ? "flex-end" : "flex-start" }}>
      <div style={isUser ? styles.userBubble : styles.assistantBubble}>
        {content}
      </div>
    </div>
  );
}

const styles = {
  row: {
    display: "flex",
    width: "100%",
  },
  userBubble: {
    maxWidth: "72%",
    background: "#6b4c3b",
    color: "#fff",
    padding: "12px 16px",
    borderRadius: "18px 18px 4px 18px",
    fontSize: 15,
    lineHeight: 1.6,
    whiteSpace: "pre-wrap",
  },
  assistantBubble: {
    maxWidth: "78%",
    background: "#f5e6d8",
    color: "#3d2f2f",
    padding: "12px 16px",
    borderRadius: "18px 18px 18px 4px",
    fontSize: 15,
    lineHeight: 1.6,
    whiteSpace: "pre-wrap",
  },
};
