import React, { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000";
const token = () => localStorage.getItem("token");

async function api(path, opts = {}) {
  const res = await fetch(API + path, {
    ...opts,
    headers: {
      ...(opts.headers || {}),
      Authorization: `Bearer ${token()}`,
    },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export default function DCTTribeLeaderView() {
  const [category, setCategory] = useState("food");
  const [signalId, setSignalId] = useState("");
  const [status, setStatus] = useState(null);
  const [msg, setMsg] = useState("");

  async function refresh() {
    if (!signalId) return;
    const r = await api(`/api/dct/status?signal_id=${encodeURIComponent(signalId)}&category=${encodeURIComponent(category)}`);
    setStatus(r);
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  async function boost() {
    if (!signalId) return setMsg("Paste a Signal ID from step A.");
    setMsg("");
    await api("/api/dct/boost", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ signal_id: signalId, category }),
    });
    setMsg("✅ Boost recorded (amplification event).");
    refresh();
  }

  const tiers = [
    { min: 100, discount: 10 },
    { min: 200, discount: 20 },
    { min: 300, discount: 50 },
  ];

  const interest = status?.interest_count || 0;
  const nextTier = tiers.find((t) => interest < t.min) || null;
  const progressMax = nextTier ? nextTier.min : 300;
  const pct = Math.min(100, Math.round((interest / progressMax) * 100));

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 10, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>C) Tribe Leader — Amplify toward higher discount</h3>

      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="food">food</option>
          <option value="event">event</option>
          <option value="product">product</option>
        </select>
        <input
          style={{ flex: 1 }}
          value={signalId}
          onChange={(e) => setSignalId(e.target.value)}
          placeholder="Paste Signal ID"
        />
        <button onClick={refresh}>Refresh</button>
      </div>

      <button onClick={boost}>4) Boost / Rally</button>

      <div style={{ marginTop: 10, whiteSpace: "pre-wrap" }}>{msg}</div>

      {status && (
        <>
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 12, opacity: 0.8 }}>Interest Count</div>
            <div style={{ fontSize: 22, fontWeight: 800 }}>{interest}</div>

            <div style={{ marginTop: 10, height: 12, background: "#eee", borderRadius: 999 }}>
              <div style={{ height: 12, width: `${pct}%`, background: "#111", borderRadius: 999 }} />
            </div>

            <div style={{ marginTop: 6, opacity: 0.85 }}>
              {nextTier
                ? `Next tier: ${nextTier.discount}% at ${nextTier.min} buyers`
                : `Max tier reached (50%)`}
            </div>
          </div>

          <div style={{ marginTop: 12, padding: 10, background: "#111", color: "#0f0", borderRadius: 8 }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>DCT Status</div>
            <pre style={{ margin: 0 }}>{JSON.stringify(status, null, 2)}</pre>
          </div>
        </>
      )}
    </div>
  );
}
