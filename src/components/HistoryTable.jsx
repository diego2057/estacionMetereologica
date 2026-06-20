import { useEffect, useState } from "react";
import { fetchHistory } from "../api";

const PAGE_SIZE = 10;

export default function HistoryTable() {
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHistory(50)
      .then(setRows)
      .catch((e) => setError(e.message));
  }, []);

  const totalPages = Math.ceil(rows.length / PAGE_SIZE);
  const pageRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const fmt = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString() + " " + d.toLocaleTimeString();
  };

  return (
    <div className="card">
      <h2 className="card-title">Historial de Lecturas</h2>
      <p className="card-subtitle">Últimas 50 lecturas — página {page} de {totalPages || 1}</p>

      {error && <p className="error">{error}</p>}
      {!rows.length && !error && <p className="loading">Cargando...</p>}

      {rows.length > 0 && (
        <>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Fecha y Hora</th>
                  <th>Dispositivo</th>
                  <th>Temperatura (°C)</th>
                  <th>Humedad (%)</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((r, i) => (
                  <tr key={r.id}>
                    <td>{(page - 1) * PAGE_SIZE + i + 1}</td>
                    <td>{fmt(r.recorded_at)}</td>
                    <td>{r.device_id}</td>
                    <td className="val-temp">{r.temperature?.toFixed(2)}</td>
                    <td className="val-hum">{r.humidity?.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button onClick={() => setPage(1)} disabled={page === 1}>«</button>
            <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}>‹</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={p === page ? "active" : ""}
              >
                {p}
              </button>
            ))}
            <button onClick={() => setPage((p) => p + 1)} disabled={page === totalPages}>›</button>
            <button onClick={() => setPage(totalPages)} disabled={page === totalPages}>»</button>
          </div>
        </>
      )}
    </div>
  );
}
