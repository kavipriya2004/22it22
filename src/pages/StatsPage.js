import React from "react";
import { loadLinks } from "./storage";
import { getLogs } from "../logger";

function StatsPage() {
  const links = loadLinks();
  const logs = getLogs();

  return (
    <div>
      <h2>Statistics</h2>

      {links.map((l, i) => (
        <div key={i} style={{ marginBottom: 10 }}>
          <p>
            <b>{window.location.origin}/{l.code}</b><br />
            Original: {l.url}<br />
            Expires: {new Date(l.expiry).toLocaleString()}<br />
            Total Clicks: {l.clicks.length}
          </p>
        </div>
      ))}

      <h3>Logs</h3>
      <ul>
        {logs.map((lg, i) => (
          <li key={i}>{lg.time} - {lg.event}</li>
        ))}
      </ul>
    </div>
  );
}

export default StatsPage;
