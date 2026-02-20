export default function FixesTable({ data }) {
  if (!data) return null;

  return (
    <div style={card}>
      <h3 style={{ marginTop: 0 }}>Fixes Applied</h3>

      <div style={{ overflowX: "auto" }}>
        <table style={table}>
          <thead>
            <tr>
              <th style={th}>File</th>
              <th style={th}>Bug Type</th>
              <th style={th}>Line Number</th>
              <th style={th}>Commit Message</th>
              <th style={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.fixes.map((fx, idx) => {
              const ok = fx.status === "FIXED";
              return (
                <tr key={idx} style={{ background: idx % 2 ? "#fafafa" : "white" }}>
                  <td style={td}>{fx.file}</td>
                  <td style={td}>{fx.bug_type}</td>
                  <td style={td}>{fx.line_number}</td>
                  <td style={td}>{fx.commit_message}</td>
                  <td style={{ ...td, fontWeight: 800, color: ok ? "#117733" : "#aa1111" }}>
                    {ok ? "✓ Fixed" : "✗ Failed"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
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

const table = { width: "100%", borderCollapse: "collapse", minWidth: 800 };
const th = { textAlign: "left", borderBottom: "1px solid #ddd", padding: 10 };
const td = { borderBottom: "1px solid #eee", padding: 10, verticalAlign: "top" };