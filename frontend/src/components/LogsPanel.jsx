export default function LogsPanel({ runData, error, status }) {
  if (!runData && !error && status !== "RUNNING") return null;

  const detected = runData?.detected;
  const docker = runData?.docker;
  const bug = runData?.bug;

  return (
    <div style={{ marginTop: 16, border: "1px solid #222", borderRadius: 12, padding: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>Run Output</h3>
        <span style={miniStatus(status, runData?.final_status)}>
          {runData?.final_status || status || "IDLE"}
        </span>
      </div>

      {status === "RUNNING" && <LoadingBar />}

      {bug?.type && (
        <div style={{ marginTop: 10 }}>
          <b>Bug Type:</b> {bug.type}<br />
          <b>Summary:</b> {bug.summary}
        </div>
      )}

      {detected && (
        <div style={{ marginTop: 10, display: "grid", gap: 6 }}>
          <div><b>Detected:</b> {detected.type}</div>
          <div><b>Root:</b> {detected.root}</div>
          <div><b>Image:</b> {detected.image}</div>
          <div><b>Command:</b> <code>{detected.command}</code></div>
        </div>
      )}

      {docker && (
        <div style={{ marginTop: 12 }}>
          <div style={{ marginBottom: 8 }}>
            <b>Return Code:</b> {docker.returncode}
          </div>

          <details open style={detailsStyle}>
            <summary style={summaryStyle}>STDERR</summary>
            <pre style={preStyle}>{docker.stderr || "(empty)"}</pre>
          </details>

          <details style={detailsStyle}>
            <summary style={summaryStyle}>STDOUT</summary>
            <pre style={preStyle}>{docker.stdout || "(empty)"}</pre>
          </details>
        </div>
      )}

      {error && (
        <div style={{ marginTop: 12, color: "#ff6b6b" }}>
          <b>Error:</b> {error}
        </div>
      )}
    </div>
  );
}

function miniStatus(status, finalStatus) {
  const label = finalStatus || status || "IDLE";
  const bg =
    label === "PASSED" || label === "DONE" ? "#0f3d24" :
    label === "FAILED" ? "#4a1212" :
    label === "RUNNING" ? "#1d2f4f" :
    "#222";

  return {
    padding: "4px 8px",
    borderRadius: 999,
    fontSize: 12,
    background: bg,
    color: "#fff",
    border: "1px solid #111",
  };
}

function LoadingBar() {
  return (
    <div style={{ marginTop: 10, height: 8, background: "#222", borderRadius: 999, overflow: "hidden" }}>
      <div style={barAnim} />
    </div>
  );
}

const barAnim = {
  height: "100%",
  width: "40%",
  background: "#6ea8fe",
  animation: "slide 1s infinite linear",
};

const detailsStyle = { marginTop: 10, border: "1px solid #333", borderRadius: 10, padding: 8 };
const summaryStyle = { cursor: "pointer", fontWeight: 600 };
const preStyle = { whiteSpace: "pre-wrap", background: "#0f0f0f", padding: 10, borderRadius: 8, marginTop: 8 };
