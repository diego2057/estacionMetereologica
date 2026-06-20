import { useEffect, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { fetchHistory } from "../api";

export default function SensorChart() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHistory(30)
      .then((rows) => {
        const sorted = [...rows].reverse().map((r) => ({
          hora: new Date(r.recorded_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          temperatura: parseFloat(r.temperature?.toFixed(1)),
          humedad: parseFloat(r.humidity?.toFixed(1)),
        }));
        setData(sorted);
      })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div className="card">
      <h2 className="card-title">Temperatura y Humedad</h2>
      <p className="card-subtitle">Últimas 30 lecturas del sensor SHTC3</p>

      {error && <p className="error">{error}</p>}
      {!data.length && !error && <p className="loading">Cargando...</p>}

      {data.length > 0 && (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a3a5c" />
            <XAxis dataKey="hora" tick={{ fill: "#94a3b8", fontSize: 11 }} />
            <YAxis yAxisId="temp" domain={["auto", "auto"]} tick={{ fill: "#f87171", fontSize: 11 }} />
            <YAxis yAxisId="hum" orientation="right" domain={[0, 100]} tick={{ fill: "#60a5fa", fontSize: 11 }} />
            <Tooltip
              contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8 }}
              labelStyle={{ color: "#cbd5e1" }}
            />
            <Legend wrapperStyle={{ color: "#94a3b8" }} />
            <Line yAxisId="temp" type="monotone" dataKey="temperatura" stroke="#f87171" strokeWidth={2} dot={false} name="Temp (°C)" />
            <Line yAxisId="hum" type="monotone" dataKey="humedad" stroke="#60a5fa" strokeWidth={2} dot={false} name="Humedad (%)" />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
