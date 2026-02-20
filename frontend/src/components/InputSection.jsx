import { useState } from "react";
import { runAgent, getRunStatus } from "../services/api";
import { useRun } from "../context/RunContext";
import LoadingSpinner from "./LoadingSpinner";

function normalizeUpperUnderscore(s) {
  return (s || "")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "_")
    .replace(/[^A-Z0-9_]/g, "");
}

export default function InputSection() {
  const {
    form,
    setForm,
    loading,
    setLoading,
    setRunId,
    setRunData,
    error,
    setError,
  } = useRun();

  const [polling, setPolling] = useState(false);

  async function handleRun() {
    setError("");
    setRunData(null);

    const repo_url = form.repo_url.trim();
    const team_name = form.team_name.trim();
    const team_leader = form.team_leader.trim();

    if (!repo_url || !team_name || !team_leader) {
      setError("Please fill Repo URL, Team Name, and Team Leader Name.");
      return;
    }

    // Optional: enforce uppercase formatting in UI (backend also does it)
    const payload = {
      repo_url,
      team_name: normalizeUpperUnderscore(team_name).replaceAll("_", " "),
      team_leader: normalizeUpperUnderscore(team_leader).replaceAll("_", " "),
    };

    try {
      setLoading(true);
      const { run_id } = await runAgent(payload);
      setRunId(run_id);

      setPolling(true);
      // Poll backend until DONE/FAILED
      while (true) {
        const status = await getRunStatus(run_id);
      if (status.state === "DONE") {
  setRunData(status.result);
  break;
}

if (status.state === "FAILED") {
  setRunData(status.result); // may be null
  setError(status.error || "Run failed (no error message returned).");
  break;
}

        await new Promise((r) => setTimeout(r, 1500));
      }
    } catch (e) {
      setError(e?.response?.data?.detail || e.message || "Something went wrong.");
    } finally {
      setPolling(false);
      setLoading(false);
    }
  }

  return (
    <div style={cardStyle}>
      <h2 style={{ margin: 0 }}>Run Agent</h2>

      <div style={gridStyle}>
        <label style={labelStyle}>
          GitHub Repository URL
          <input
            style={inputStyle}
            value={form.repo_url}
            onChange={(e) => setForm({ ...form, repo_url: e.target.value })}
            placeholder="https://github.com/user/repo"
          />
        </label>

        <label style={labelStyle}>
          Team Name
          <input
            style={inputStyle}
            value={form.team_name}
            onChange={(e) => setForm({ ...form, team_name: e.target.value })}
            placeholder="RIFT ORGANISERS"
          />
        </label>

        <label style={labelStyle}>
          Team Leader Name
          <input
            style={inputStyle}
            value={form.team_leader}
            onChange={(e) => setForm({ ...form, team_leader: e.target.value })}
            placeholder="Saiyam Kumar"
          />
        </label>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button style={btnStyle} onClick={handleRun} disabled={loading}>
          {loading ? "Running..." : "Run Agent"}
        </button>
        {(loading || polling) && <LoadingSpinner />}
      </div>

      {error && <p style={{ color: "crimson", marginTop: 12 }}>{error}</p>}
    </div>
  );
}

const cardStyle = {
  border: "1px solid var(--border)",
  borderRadius: 18,
  padding: 20,
  background: "var(--card)",
};


const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: 12,
  marginTop: 12,
  marginBottom: 12,
};

const labelStyle = { display: "flex", flexDirection: "column", gap: 6, fontSize: 14 };
const inputStyle = {
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid #ddd",
  outline: "none",
};

const btnStyle = {
  padding: "10px 14px",
  borderRadius: 10,
  border: "1px solid #111",
  background: "#111",
  color: "white",
  cursor: "pointer",
};
