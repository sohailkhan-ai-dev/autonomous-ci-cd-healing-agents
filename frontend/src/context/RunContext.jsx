import React, { createContext, useContext, useMemo, useState } from "react";

const RunContext = createContext(null);

export function RunProvider({ children }) {
  const [form, setForm] = useState({
    repo_url: "",
    team_name: "",
    team_leader: "",
  });

  const [loading, setLoading] = useState(false);
  const [runId, setRunId] = useState(null);
  const [runData, setRunData] = useState(null);
  const [error, setError] = useState("");

  const value = useMemo(
    () => ({
      form,
      setForm,
      loading,
      setLoading,
      runId,
      setRunId,
      runData,
      setRunData,
      error,
      setError,
    }),
    [form, loading, runId, runData, error]
  );

  return <RunContext.Provider value={value}>{children}</RunContext.Provider>;
}

export function useRun() {
  const ctx = useContext(RunContext);
  if (!ctx) throw new Error("useRun must be used inside RunProvider");
  return ctx;
}