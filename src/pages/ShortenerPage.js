import React, { useState } from "react";
import { loadLinks, saveLinks, randomCode } from "./storage";
import { addLog } from "../logger";

function ShortenerPage() {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [links, setLinks] = useState(loadLinks());

  function shorten() {
    setError("");

    if (!url.startsWith("http")) {
      setError("Enter a valid URL (http/https)");
      return;
    }

    let finalCode = code || randomCode();
    if (links.find(l => l.code === finalCode)) {
      setError("Shortcode already exists");
      return;
    }

    let expiry = Date.now() + 30 * 60 * 1000; // 30 minutes default
    let newLink = { url, code: finalCode, expiry, clicks: [] };

    let updated = [...links, newLink];
    setLinks(updated);
    saveLinks(updated);
    addLog("CREATED", newLink);

    setUrl("");
    setCode("");
  }

  return (
    <div>
      <h2>Shorten a URL</h2>
      <input
        placeholder="Enter URL"
        value={url}
        onChange={e => setUrl(e.target.value)}
      />
      <input
        placeholder="Custom shortcode (optional)"
        value={code}
        onChange={e => setCode(e.target.value)}
      />
      <button onClick={shorten}>Shorten</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h3>All Links</h3>
      <ul>
        {links.map((l, i) => (
          <li key={i}>
            {window.location.origin}/{l.code} → {l.url}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ShortenerPage;
