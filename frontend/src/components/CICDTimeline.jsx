export default function CICDTimeline({ data }) {
  if (!data) return null;

  return (
    <div style={card}>
      <h3 style={{ marginTop: 0 }}>CI/CD Status Timeline</h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {data.cicd_timeline.map((run) => {
          const ok = run.status === "PASSED";
          return (
            <div key={run.iteration} style={item}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ fontWeight: 800 }}>Run {run.iteration}</span>
                <span style={badge(ok)}>{run.status}</span>
                <span style={{ color: "#666" }}>
                  ({data.iterations_used}/{data.retry_limit})
                </span>
              </div>
              <div style={{ color: "#666" }}>{run.timestamp}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const card = {
  border: "1px solid #e5e5e5",
  borderRadius: 14,
  padding: 16,
  background: "white",
};

const item = {
  border: "1px solid #eee",
  borderRadius: 12,
  padding: 12,
  background: "#fafafa",
};

const badge = (ok) => ({
  padding: "4px 10px",
  borderRadius: 999,
  border: `1px solid ${ok ? "#33cc66" : "#ff4d4d"}`,
  background: ok ? "#e8fff1" : "#ffe8e8",
  color: ok ? "#117733" : "#aa1111",
  fontWeight: 800,
  fontSize: 12,
});