export function loadLinks() {
  return JSON.parse(localStorage.getItem("links") || "[]");
}

export function saveLinks(links) {
  localStorage.setItem("links", JSON.stringify(links));
}

export function randomCode() {
  return Math.random().toString(36).substring(2, 7);
}
