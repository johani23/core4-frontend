const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

/* --------------------------------------------------
 * Helpers
 * -------------------------------------------------- */
async function safeJson(res) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json();
}

/**
 * Inject Authority headers when required.
 * For demo purposes, role is fixed.
 * In production, this comes from session / auth.
 */
function withAuthorityHeaders(headers = {}) {
  return {
    ...headers,
    "X-Authority-Role": "market_fairness_lead",
  };
}

/* --------------------------------------------------
 * Authority – Incidents (CORRECT PATHS)
 * -------------------------------------------------- */

export async function fetchIncidents() {
  const res = await fetch(`${API_BASE}/authority/incidents`);
  return safeJson(res);
}

export async function fetchIncidentDetails(id) {
  const res = await fetch(`${API_BASE}/authority/incidents/${id}`);
  return safeJson(res);
}

export async function resolveIncident(id, body) {
  const res = await fetch(`${API_BASE}/authority/incidents/${id}/decide`
, {
    method: "POST",
    headers: withAuthorityHeaders({
      "Content-Type": "application/json",
    }),
    body: JSON.stringify(body),
  });
  return safeJson(res);
}

/* --------------------------------------------------
 * Authority Overview (Dashboard KPIs)
 * -------------------------------------------------- */

export async function fetchAuthorityOverview() {
  const res = await fetch(`${API_BASE}/authority/overview`);
  return safeJson(res);
}
