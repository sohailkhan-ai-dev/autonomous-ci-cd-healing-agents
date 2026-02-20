import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function ScorePanel({ data }) {
  if (!data) return null;

  const s = data.score;
  const chartData = [
    { name: "Base", value: s.base },
    { name: "Bonus", value: s.speed_bonus },
    { name: "Penalty", value: -Math.abs(s.efficiency_penalty) },
    { name: "Final", value: s.final },
  ];

  return (
    <div style={card}>
      <h3 style={{ marginTop: 0 }}>Score Breakdown</h3>

      <div style={grid}>
        <div style={pill}>Base: {s.base}</div>
        <div style={pill}>Speed Bonus: +{s.speed_bonus}</div>
        <div style={pill}>Efficiency Penalty: {s.efficiency_penalty}</div>
        <div style={{ ...pill, fontWeight: 800 }}>Final: {s.final}</div>
      </div>

      <div style={{ width: "100%", height: 220, marginTop: 10 }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p style={{ color: "#666", marginTop: 8 }}>
        Rules: Base 100, +10 if &lt; 5 minutes, −2 per commit over 20.
      </p>
    </div>
  );
}

const card = {
  border: "1px solid #e5e5e5",
  borderRadius: 14,
  padding: 16,
  background: "white",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: 10,
};

const pill = {
  border: "1px solid #ddd",
  borderRadius: 12,
  padding: 10,
  background: "#fafafa",
};