// Very simple logger
export function addLog(event, data) {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  logs.push({ time: new Date().toLocaleString(), event, data });
  localStorage.setItem("logs", JSON.stringify(logs));
}

export function getLogs() {
  return JSON.parse(localStorage.getItem("logs") || "[]");
}
