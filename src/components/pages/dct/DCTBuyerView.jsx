import React, { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000";

function token() {
  return localStorage.getItem("token");
}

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

export default function DCTBuyerView() {
  const [category, setCategory] = useState("food");
  const [featureValue, setFeatureValue] = useState("Healthy / low sugar");
  const [imageUrl, setImageUrl] = useState("https://picsum.photos/seed/core4/600/400");
  const [signalId, setSignalId] = useState(null);
  const [gravity, setGravity] = useState(null);
  const [interestCount, setInterestCount] = useState(0);
  const [msg, setMsg] = useState("");

  async function refreshGravity() {
    try {
      const g = await api(`/api/gravity/evaluate/${encodeURIComponent(category)}`, { method: "POST" });
      setGravity(g);
    } catch (e) {
      setMsg(String(e.message || e));
    }
  }

  useEffect(() => {
    refreshGravity();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  async function createSignal() {
    setMsg("");
    const payload = {
      category,
      feature_value: featureValue,
      image_url: imageUrl,
    };
    const r = await api("/api/dct/signal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSignalId(r.signal_id);
    setMsg(`✅ Signal created: ${r.signal_id}`);
    refreshGravity();
  }

  async function markInterested() {
    if (!signalId) return setMsg("Create a signal first.");
    setMsg("");
    const r = await api("/api/dct/interest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ signal_id: signalId, category }),
    });
    setInterestCount(r.total_interest);
    setMsg(`✅ Interest recorded. Total interest: ${r.total_interest}`);
    refreshGravity();
  }

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 10, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>A) Demand Signal — Create & Accumulate</h3>

      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="food">food</option>
          <option value="event">event</option>
          <option value="product">product</option>
        </select>

        <input
          style={{ flex: 1 }}
          value={featureValue}
          onChange={(e) => setFeatureValue(e.target.value)}
          placeholder="Feature/value (e.g., Healthy, Limited seats)"
        />
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <input
          style={{ flex: 1 }}
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Image URL (or later upload)"
        />
        <button onClick={createSignal}>1) Post Signal</button>
      </div>

      {signalId && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 12, opacity: 0.8 }}>Signal ID: {signalId}</div>
          <img src={imageUrl} alt="signal" style={{ width: "100%", maxWidth: 560, borderRadius: 10, marginTop: 6 }} />
        </div>
      )}

      <button onClick={markInterested}>2) Audience: I’m Interested</button>

      <div style={{ marginTop: 10, whiteSpace: "pre-wrap" }}>{msg}</div>

      <div style={{ marginTop: 12, padding: 10, background: "#111", color: "#0f0", borderRadius: 8 }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Gravity Snapshot</div>
        <pre style={{ margin: 0 }}>{gravity ? JSON.stringify(gravity, null, 2) : "No data yet"}</pre>
      </div>

      <div style={{ marginTop: 8, opacity: 0.8 }}>
        Current interest count (UI): <b>{interestCount}</b>
      </div>
    </div>
  );
}
