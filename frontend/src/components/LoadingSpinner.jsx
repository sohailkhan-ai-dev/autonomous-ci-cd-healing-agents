export default function LoadingSpinner({ text = "Running agent..." }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <div
        style={{
          width: 18,
          height: 18,
          border: "3px solid #ccc",
          borderTop: "3px solid #111",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />
      <span>{text}</span>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg);} }
      `}</style>
    </div>
  );
}