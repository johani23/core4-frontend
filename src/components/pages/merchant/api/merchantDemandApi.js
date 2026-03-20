const API_BASE = import.meta?.env?.VITE_API_BASE || "http://127.0.0.1:8000";

export async function fetchMerchantDemandSignals(merchantId) {
  const url = `${API_BASE}/api/merchant/demand-signals/${merchantId}`;
  const res = await fetch(url);

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Failed to fetch signals (${res.status}). ${text}`);
  }

  return res.json();
}

/**
 * Optional (only if you implement the backend endpoint later)
 * Example endpoint:
 * POST /api/merchant/demand-signals/{merchant_id}/review/{market_intention_id}
 * body: { action: "viewed"|"interested"|"not_fit", note?: "..." }
 */
export async function reviewMerchantSignal({
  merchantId,
  marketIntentionId,
  action = "viewed",
  note = "",
}) {
  const url = `${API_BASE}/api/merchant/demand-signals/${merchantId}/review/${marketIntentionId}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, note }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Review failed (${res.status}). ${text}`);
  }

  return res.json();
}
