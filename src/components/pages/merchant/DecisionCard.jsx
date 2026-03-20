import React, { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

export default function DecisionCard({ marketId = "electronics" }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchState() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/market/state/${marketId}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || "Error");
      setData(json);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function applyProposal() {
    if (!data?.latest_proposal?.id) return;

    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/api/pricing/apply/${data.latest_proposal.id}`,
        { method: "POST" }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || "Apply failed");
      await fetchState();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchState();
  }, [marketId]);

  const proposal = data?.latest_proposal;
  const gravity = data?.gravity;

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 max-w-xl mx-auto border">
      <h2 className="text-xl font-semibold mb-4">
        Market Decision – {marketId}
      </h2>

      {error && <div className="text-red-500 mb-2">{error}</div>}
      {loading && <div className="text-gray-500 mb-2">Loading...</div>}

      {gravity && (
        <div className="mb-4 text-sm text-gray-600">
          <div>GI: {gravity.gi.toFixed(1)}</div>
          <div>Mode: {gravity.mode}</div>
          <div>Confidence: {gravity.confidence.toFixed(2)}</div>
        </div>
      )}

      {proposal && (
        <div className="space-y-2">
          <div className="text-lg">
            Current Price: <strong>{proposal.current_price}</strong>
          </div>

          <div className="text-lg">
            Proposed Price:{" "}
            <strong>{proposal.proposed_price}</strong>{" "}
            <span
              className={
                proposal.delta_pct >= 0
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              ({proposal.delta_pct}%)
            </span>
          </div>

          <div>
            Expected Revenue Impact:{" "}
            <strong
              className={
                proposal.expected_revenue_delta_pct >= 0
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              {proposal.expected_revenue_delta_pct}%
            </strong>
          </div>

          <div>Elasticity: {proposal.elasticity}</div>
          <div>Risk: {proposal.risk_band}</div>

          <div>
            Guardrail:{" "}
            <span
              className={
                proposal.guardrail_status === "PASS"
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              {proposal.guardrail_status}
            </span>
          </div>

          <button
            onClick={applyProposal}
            disabled={proposal.guardrail_status !== "PASS"}
            className={`mt-4 px-4 py-2 rounded-lg text-white ${
              proposal.guardrail_status === "PASS"
                ? "bg-black"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Apply Price
          </button>
        </div>
      )}
    </div>
  );
}
