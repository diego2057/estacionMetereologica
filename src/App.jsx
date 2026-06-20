import LatestReading from "./components/LatestReading";
import SensorChart from "./components/SensorChart";
import HistoryTable from "./components/HistoryTable";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Estaci&#243;n Meteorol&#243;gica</h1>
        <p className="author">Creada por Diego Mu&#241;oz</p>
      </header>

      <main className="dashboard">
        <LatestReading />
        <SensorChart />
        <HistoryTable />
      </main>

      <footer className="footer">
        <p>Sensor SHTC3 &middot; ESP32-WROOM-32U &middot; AWS Lambda &middot; Supabase</p>
      </footer>
    </div>
  );
}