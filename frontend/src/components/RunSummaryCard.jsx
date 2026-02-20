export default function RunSummaryCard({ data }) {
  if (!data) return null;

  const passed = data.final_status === "PASSED";

  return (
    <div style={card}>
      <h3 style={{ marginTop: 0 }}>Run Summary</h3>

      <div style={row}>
        <span style={k}>Repository</span>
        <span style={v}>{data.repo_url}</span>
      </div>
      <div style={row}>
        <span style={k}>Team</span>
        <span style={v}>
          {data.team_name} — {data.team_leader}
        </span>
      </div>
      <div style={row}>
        <span style={k}>Branch Created</span>
        <span style={v}>{data.branch_name}</span>
      </div>
      <div style={row}>
        <span style={k}>Failures / Fixes</span>
        <span style={v}>
          {data.total_failures} failures, {data.total_fixes} fixes
        </span>
      </div>
      <div style={row}>
        <span style={k}>Final CI/CD</span>
        <span
          style={{
            ...badge,
            background: passed ? "#e8fff1" : "#ffe8e8",
            borderColor: passed ? "#33cc66" : "#ff4d4d",
            color: passed ? "#117733" : "#aa1111",
          }}
        >
          {data.final_status}
        </span>
      </div>
      <div style={row}>
        <span style={k}>Total Time</span>
        <span style={v}>{Math.round(data.duration_seconds)} seconds</span>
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
const row = { display: "flex", justifyContent: "space-between", gap: 16, padding: "8px 0" };
const k = { color: "#555" };
const v = { fontWeight: 600, textAlign: "right", overflowWrap: "anywhere" };
const badge = {
  padding: "4px 10px",
  borderRadius: 999,
  border: "1px solid",
  fontWeight: 700,
  fontSize: 12,
};
