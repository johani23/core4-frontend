export const API_BASE = "http://localhost:8000";

export function getToken(): string | null {
  return localStorage.getItem("token");
}

export async function api(path: string, opts: any = {}) {
  const token = getToken();
  const headers: any = {
    "Content-Type": "application/json",
    ...(opts.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...opts, headers });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || `HTTP ${res.status}`);
  }
  return res.json();
}
