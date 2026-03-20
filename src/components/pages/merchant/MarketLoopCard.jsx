import React, { useEffect, useState } from "react";

export default function MarketLoopCard({ marketId = "electronics" }) {
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function fetchState() {
    setLoading(true);
    setErr("");
    try {
      const res = await fetch(`/api/market/state/${encodeURIComponent(marketId)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || "Failed");
      setState(data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function applyProposal() {
    if (!state?.latest_proposal?.id) return;
    setLoading(true);
    setErr("");
    try {
      const res = await fetch(`/api/pricing/apply/${state.latest_proposal.id}`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || "Apply failed");
      await fetchState();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchState();
    // eslint-disable-next-line
  }, [marketId]);

  const g = state?.gravity;
  const p = state?.latest_proposal;

  return (
    <div className="rounded-2xl p-4 shadow bg-white border">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500">Market</div>
          <div className="text-xl font-semibold">{marketId}</div>
        </div>
        <button
          onClick={fetchState}
          className="px-3 py-2 rounded-xl border hover:bg-gray-50"
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {err && <div className="mt-3 text-red-600 text-sm">{err}</div>}

      {!g ? (
        <div className="mt-4 text-gray-500">Loading…</div>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Metric label="GI" value={g.gi} />
            <Metric label="Rho" value={g.rho} />
            <Metric label="VN" value={g.vn} />
            <Metric label="CC" value={g.cc} />
            <Metric label="Mode" value={g.mode} />
            <Metric label="Confidence" value={g.confidence} />
          </div>

          <div className="mt-4 p-3 rounded-xl border bg-gray-50">
            <div className="text-sm text-gray-500">Current Price</div>
            <div className="text-2xl font-semibold">{Number(g.current_price).toFixed(2)}</div>
          </div>

          <div className="mt-4 p-3 rounded-xl border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Latest Pricing Proposal</div>
                {p ? (
                  <div className="text-lg font-semibold">
                    {Number(p.proposed_price).toFixed(2)}{" "}
                    <span className="text-sm text-gray-500">
                      ({p.delta_pct > 0 ? "+" : ""}{p.delta_pct}%)
                    </span>
                  </div>
                ) : (
                  <div className="text-gray-500">No proposals yet</div>
                )}
              </div>

              <button
                onClick={applyProposal}
                disabled={loading || !p || p.guardrail_status !== "PASS"}
                className={`px-4 py-2 rounded-xl text-white ${
                  !p || p.guardrail_status !== "PASS"
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-black hover:opacity-90"
                }`}
              >
                Apply
              </button>
            </div>

            {p && (
              <div className="mt-2 text-sm text-gray-600">
                <div><span className="text-gray-500">Guardrail:</span> {p.guardrail_status} {p.guardrail_reason ? `— ${p.guardrail_reason}` : ""}</div>
                <div className="mt-1"><span className="text-gray-500">Reason:</span> {p.reason}</div>
                <div className="mt-1"><span className="text-gray-500">Trace:</span> {p.trace_id}</div>
              </div>
            )}
          </div>

          <div className="mt-4">
            <div className="text-sm text-gray-500 mb-2">Recent Events</div>
            <div className="space-y-2 max-h-48 overflow-auto">
              {(state?.recent_events || []).map((e, idx) => (
                <div key={idx} className="text-sm p-2 rounded-lg border bg-white">
                  <div className="font-medium">{e.event_type} <span className="text-gray-400">({Number(e.strength).toFixed(2)})</span></div>
                  <div className="text-gray-500">Trace: {e.trace_id}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="p-3 rounded-xl border bg-white">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-lg font-semibold">{typeof value === "number" ? value.toFixed(1) : value}</div>
    </div>
  );
}
