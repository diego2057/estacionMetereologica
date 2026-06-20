const API_URL = import.meta.env.VITE_API_URL ?? "https://lci557zt59.execute-api.us-east-1.amazonaws.com";
const API_KEY = import.meta.env.VITE_API_KEY ?? "una_clave_larga_y_segura";

const headers = { "x-api-key": API_KEY, "Content-Type": "application/json" };

export async function fetchLatest() {
  const res = await fetch(`${API_URL}/sensor-data/latest`, { headers });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export async function fetchHistory(limit = 50) {
  const res = await fetch(`${API_URL}/sensor-data/history?limit=${limit}`, { headers });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  const json = await res.json();
  // Lambda devuelve { data: [...], count: N }
  return Array.isArray(json) ? json : (json.data ?? []);
}

export async function fetchStats() {
  const res = await fetch(`${API_URL}/sensor-data/stats`, { headers });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}
