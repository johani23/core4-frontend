import React, { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import DemandSignalFilters from "./components/DemandSignalFilters";
import DemandSignalCard from "./components/DemandSignalCard";

const API_BASE =
  import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

export default function MerchantDemandSignals() {
  const params = useParams();
  const [searchParams] = useSearchParams();

  const merchantId =
    Number(params.merchantId) ||
    Number(searchParams.get("merchantId")) ||
    1;

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");

  // Filters
  const [query, setQuery] = useState("");
  const [minScore, setMinScore] = useState("");
  const [timeHorizon, setTimeHorizon] = useState("");
  const [onlyHasPrice, setOnlyHasPrice] = useState(false);

  // ------------------------------------------------------------
  // Load demand signals
  // ------------------------------------------------------------
  async function load() {
    setLoading(true);
    setErr("");

    try {
      const res = await fetch(
        `${API_BASE}/api/merchant/demand-signals/${merchantId}`
      );

      if (!res.ok) {
        throw new Error("Failed to load demand signals");
      }

      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(e?.message || "Error loading data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [merchantId]);

  // ------------------------------------------------------------
  // Filters logic
  // ------------------------------------------------------------
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const min = Number(minScore || 0);

    return (items || []).filter((x) => {
      const scoreOk = (x.signal_score ?? 0) >= min;
      const timeOk =
        !timeHorizon || (x.time_horizon || "") === timeHorizon;

      const text = `${x.feature_text || ""}`.toLowerCase();
      const nf = Array.isArray(x.normalized_features)
        ? x.normalized_features.join(" ").toLowerCase()
        : `${x.normalized_features || ""}`.toLowerCase();

      const queryOk = !q || text.includes(q) || nf.includes(q);

      const hasPriceRange =
        (x.target_price != null && x.target_price !== 0) ||
        (x.max_price != null && x.max_price !== 0);

      const priceOk = !onlyHasPrice || hasPriceRange;

      return scoreOk && timeOk && queryOk && priceOk;
    });
  }, [items, query, minScore, timeHorizon, onlyHasPrice]);

  // ------------------------------------------------------------
  // Merchant feedback
  // ------------------------------------------------------------
  async function sendFeedback(action, item, note = "") {
    try {
      await fetch(`${API_BASE}/api/merchant/demand-feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          merchant_id: merchantId,
          market_intention_id: item.market_intention_id,
          action,
          note,
        }),
      });

      load();
    } catch (e) {
      alert("تعذر تسجيل رد التاجر.");
    }
  }

  // ------------------------------------------------------------
  // Merchant Commitment
  // ------------------------------------------------------------
  async function handleCommit(item) {
    try {
      await fetch(
        `${API_BASE}/api/merchant/commit/${item.market_intention_id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            merchant_id: merchantId,
            capacity: 500,
            confirmed_min_price: 95,
            confirmed_max_price: 120,
            delivery_window: "2-4 weeks",
            moq: 50,
          }),
        }
      );

      alert("✅ Commitment created");
      load();
    } catch (e) {
      alert("Commitment failed.");
    }
  }

  // ------------------------------------------------------------
  // UI
  // ------------------------------------------------------------
  return (
    <div className="mx-auto w-full max-w-5xl p-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Merchant Demand Signals
          </h1>
          <div className="text-sm text-gray-600">
            Merchant #{merchantId}
          </div>
        </div>

        <button
          onClick={load}
          className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
        >
          ↻ Refresh
        </button>
      </div>

      <div className="mt-5">
        <DemandSignalFilters
          query={query}
          setQuery={setQuery}
          minScore={minScore}
          setMinScore={setMinScore}
          timeHorizon={timeHorizon}
          setTimeHorizon={setTimeHorizon}
          onlyHasPrice={onlyHasPrice}
          setOnlyHasPrice={setOnlyHasPrice}
        />
      </div>

      <div className="mt-6">
        {loading && (
          <div className="rounded-2xl border bg-white p-6">
            Loading demand signals...
          </div>
        )}

        {!loading && err && (
          <div className="rounded-2xl border bg-white p-6 text-red-600">
            {err}
          </div>
        )}

        {!loading && !err && filtered.length === 0 && (
          <div className="rounded-2xl border bg-white p-6">
            No qualified signals available yet.
          </div>
        )}

        <div className="mt-4 flex flex-col gap-4">
          {filtered.map((item) => (
            <DemandSignalCard
              key={`${item.log_id}-${item.market_intention_id}`}
              item={item}
              onMarkViewed={(x) =>
                sendFeedback("viewed", x, "")
              }
              onMarkInterested={(x, note) =>
                sendFeedback("interested", x, note)
              }
              onMarkNotFit={(x, note) =>
                sendFeedback("not_fit", x, note)
              }
              onCommit={handleCommit}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
