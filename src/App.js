import { useState } from "react";
import './App.css';

function App() {
const [airport, setAirport] = useState("");

  return (
    <div className="App">
      <header className="App-header">
        <h1>Pilot Weather Risk Tool</h1>

        <input
          type="text"
          placeholder="Enter Airport (e.g. KHSI)"
          value={airport}
          onChange={(e) => setAirport(e.target.value)}
        />

        <p>You entered: {airport}</p>

        <p>
          Risk Level: {
            airport === "KHSI" ? "Moderate"
            : airport === "KGRI" ? "Low"
            : "Unknown"
          }
        </p>

      </header>
    </div>
  );
}

export default App;
