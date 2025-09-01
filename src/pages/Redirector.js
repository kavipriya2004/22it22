import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { loadLinks, saveLinks } from "./storage";
import { addLog } from "../logger";

function Redirector() {
  const { code } = useParams();
  const links = loadLinks();
  const link = links.find(l => l.code === code);

  useEffect(() => {
    if (link && Date.now() < link.expiry) {
      // record click
      link.clicks.push({
        time: new Date().toLocaleString(),
        ref: document.referrer || "direct"
      });
      saveLinks(links);
      addLog("CLICK", { code, ref: document.referrer });
      window.location.href = link.url;
    }
  }, [link, code, links]);

  if (!link) return <p>Invalid link. <Link to="/">Go Home</Link></p>;
  if (Date.now() > link.expiry) return <p>Link expired. <Link to="/">Go Home</Link></p>;

  return <p>Redirecting...</p>;
}

export default Redirector;
