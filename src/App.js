import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";
import Redirector from "./pages/Redirector";
import StatsPage from "./pages/StatsPage";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>URL Shortener App</h1>

      <nav style={{ marginBottom: 20 }}>
        <Link to="/" style={{ marginRight: 10 }}>Shorten</Link>
        <Link to="/stats">Stats</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ShortenerPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/:code" element={<Redirector />} />
      </Routes>
    </div>
  );
}

export default App;
