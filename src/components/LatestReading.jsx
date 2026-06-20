import { useEffect, useState } from "react";
import { fetchLatest } from "../api";

const INTERVAL_MS = 30000;

export default function LatestReading() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const load = async () => {
    try {
      const d = await fetchLatest();
      setData(d);
      setLastUpdate(new Date());
      setError(null);
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    load();
    const id = setInterval(load, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="card">
      <h2 className="card-title">Última Lectura</h2>
      <p className="card-subtitle">Actualización automática cada 30 s</p>

      {error && <p className="error">{error}</p>}

      {data && (
        <div className="reading-grid">
          <div className="reading-box temp">
            <span className="reading-icon">🌡️</span>
            <span className="reading-value">{data.temperature?.toFixed(1)}°C</span>
            <span className="reading-label">Temperatura</span>
          </div>
          <div className="reading-box hum">
            <span className="reading-icon">💧</span>
            <span className="reading-value">{data.humidity?.toFixed(1)}%</span>
            <span className="reading-label">Humedad</span>
          </div>
        </div>
      )}

      {lastUpdate && (
        <p className="update-time">
          Actualizado: {lastUpdate.toLocaleTimeString()}
        </p>
      )}

      {!data && !error && <p className="loading">Cargando...</p>}
    </div>
  );
}
