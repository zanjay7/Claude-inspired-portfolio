const BASE = import.meta.env.VITE_API_URL ?? "/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    let detail = "";
    try {
      detail = Object.values(await res.json()).flat().join(" ");
    } catch {
      /* non-JSON error body */
    }
    throw new Error(detail || `Request failed (${res.status})`);
  }
  return res.json();
}

/** Returns feedback oldest-first. Accepts a plain list or a DRF paginated response. */
export async function getFeedback(signal) {
  const data = await request("/feedback/", { signal });
  const items = Array.isArray(data) ? data : data.results ?? [];
  return [...items].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

export const postFeedback = ({ name, message, avatar }) =>
  request("/feedback/", { method: "POST", body: JSON.stringify({ name, message, avatar }) });
