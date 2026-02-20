import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 600000,
});

export async function runAgent(payload) {
  const { data } = await api.post("/run-agent", payload);
  return data; // { run_id }
}

export async function getRunStatus(runId) {
  const { data } = await api.get(`/runs/${runId}`);
  return data; // run status + results when done
}
