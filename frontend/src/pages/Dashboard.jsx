import InputSection from "../components/InputSection";
import RunSummaryCard from "../components/RunSummaryCard";
import ScorePanel from "../components/ScorePanel";
import FixesTable from "../components/FixesTable";
import CICDTimeline from "../components/CICDTimeline";
import LogsPanel from "../components/LogsPanel";  // ✅ FIXED PATH
import { useRun } from "../context/RunContext";

export default function Dashboard() {
  const { runData, error } = useRun(); // ✅ get error also

  return (
    <div style={wrap}>
      <header style={header}>
        <h1 style={{ margin: 0 }}>Autonomous CI/CD Healing Agent</h1>
        <p style={{ margin: "6px 0 0", color: "#666" }}>
          React dashboard interface for agent runs
        </p>
      </header>

      <div style={grid}>
        <div style={{ gridColumn: "1 / -1" }}>
          <InputSection />
        </div>

        <RunSummaryCard data={runData} />
        <ScorePanel data={runData} />

        <div style={{ gridColumn: "1 / -1" }}>
          <FixesTable data={runData} />
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <CICDTimeline data={runData} />
        </div>

        {/* ✅ ADD THIS SECTION */}
        <div style={{ gridColumn: "1 / -1" }}>
          <LogsPanel runData={runData} error={error} />
        </div>

      </div>
    </div>
  );
}

const wrap = { maxWidth: 1100, margin: "0 auto", padding: 16 };
const header = { marginBottom: 16 };
const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: 14,
};
