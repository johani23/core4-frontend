import React, { useEffect, useState } from "react";

const API_BASE =
  import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

export default function DCTConfirm() {
  const initiatorKey = "tribe_leader_1"; // pilot identity

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  async function load() {
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch(
        `${API_BASE}/api/dct/requirements/initiator/${initiatorKey}`
      );
      const data = await res.json();
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setMsg("Failed to load DCT requirements");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // ------------------------------------------------------------
  // Confirm DCT (timing + price + brackets)
  // ------------------------------------------------------------
  async function confirm(marketIntentionId) {
    const payload = {
      initiator_key: initiatorKey,
      timing_window: "soon",
      target_price: 100,
      max_price: 140,
      discount_brackets: [
        { min_qty: 1, max_qty: 10, discount_pct: 0 },
        { min_qty: 11, max_qty: 50, discount_pct: 5 },
        { min_qty: 51, max_qty: null, discount_pct: 10 },
      ],
    };

    try {
      const res = await fetch(
        `${API_BASE}/api/dct/requirements/${marketIntentionId}/confirm`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Confirm failed");

      setMsg("✅ DCT confirmed");
      load();
    } catch (e) {
      setMsg(`❌ ${e.message}`);
    }
  }

  // ------------------------------------------------------------
  // Activate Promotion (NEW STEP)
  // ------------------------------------------------------------
  async function activatePromotion(marketIntentionId) {
    try {
      const res = await fetch(
        `${API_BASE}/api/dct/promotion/${marketIntentionId}/activate`,
        {
          method: "POST",
        }
      );

      const data = await res.json();
      if (!res.ok)
        throw new Error(data?.error || "Activation failed");

      setMsg("🚀 Promotion activated");
      load();
    } catch (e) {
      setMsg(`❌ ${e.message}`);
    }
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">DCT Confirmations</h1>
      <p className="text-sm text-gray-600 mt-1">
        Tribe Leader: <b>{initiatorKey}</b>
      </p>

      <div className="mt-4">
        {loading && (
          <div className="p-4 border rounded-xl">Loading...</div>
        )}

        {!loading && rows.length === 0 && (
          <div className="p-4 border rounded-xl">
            No DCT requirements yet.
          </div>
        )}

        <div className="mt-4 space-y-3">
          {rows.map((r) => (
            <div
              key={r.id}
              className="p-4 border rounded-2xl bg-white"
            >
              <div className="text-sm text-gray-500">
                MarketIntention #{r.market_intention_id} • Status:{" "}
                <b>{r.status}</b>
              </div>

              <div className="mt-2 text-sm">
                Timing: {r.timing_window || "—"}
              </div>
              <div className="text-sm">
                Price: {r.target_price ?? "—"} →{" "}
                {r.max_price ?? "—"}
              </div>

              {/* CONFIRM BUTTON */}
              {r.status !== "confirmed" && (
                <button
                  onClick={() =>
                    confirm(r.market_intention_id)
                  }
                  className="mt-3 px-4 py-2 rounded-xl border hover:bg-gray-50"
                >
                  Confirm DCT (timing + price + brackets)
                </button>
              )}

              {/* ACTIVATE BUTTON */}
              {r.status === "confirmed" && (
                <button
                  onClick={() =>
                    activatePromotion(r.market_intention_id)
                  }
                  className="mt-3 ml-3 px-4 py-2 rounded-xl bg-purple-600 text-white"
                >
                  🚀 Start Promotion
                </button>
              )}
            </div>
          ))}
        </div>

        {msg && <div className="mt-4 text-sm">{msg}</div>}
      </div>
    </div>
  );
}
