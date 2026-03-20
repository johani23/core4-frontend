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

export default function DCTMerchantView() {
  const [category, setCategory] = useState("food");
  const [demandList, setDemandList] = useState([]);
  const [campaign, setCampaign] = useState(null);
  const [msg, setMsg] = useState("");

  async function loadList() {
    setMsg("");
    const r = await api(`/api/dct/demand-list?category=${encodeURIComponent(category)}`);
    setDemandList(r.items || []);
  }

  useEffect(() => {
    loadList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  async function autoGenerate(item) {
    setMsg("");
    const r = await api("/api/dct/auto-campaign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category,
        signal_id: item.signal_id,
        window_hours: 48,
        tiers: [
          { min_buyers: 100, discount_pct: 10 },
          { min_buyers: 200, discount_pct: 20 },
          { min_buyers: 300, discount_pct: 50 },
        ],
      }),
    });
    setCampaign(r);
    setMsg("✅ Campaign auto-generated.");
  }

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 10, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>B) Merchant — Demand List → Auto Campaign</h3>

      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="food">food</option>
          <option value="event">event</option>
          <option value="product">product</option>
        </select>
        <button onClick={loadList}>Refresh</button>
      </div>

      <div style={{ marginBottom: 10, opacity: 0.85 }}>
        Merchant sees only structured demand. No “vanity engagement”.
      </div>

      {demandList.map((x) => (
        <div key={x.signal_id} style={{ border: "1px solid #eee", borderRadius: 10, padding: 10, marginBottom: 10 }}>
          <div style={{ fontSize: 12, opacity: 0.8 }}>
            Signal: {x.signal_id} • Interest: {x.interest_count} • GI: {x.gravity_index} • Mode: {x.mode}
          </div>
          <div style={{ marginTop: 6 }}><b>{x.feature_value}</b></div>
          {x.image_url && <img src={x.image_url} alt="" style={{ width: "100%", maxWidth: 560, borderRadius: 10, marginTop: 8 }} />}
          <div style={{ marginTop: 10 }}>
            <button onClick={() => autoGenerate(x)}>Auto-Generate Campaign</button>
          </div>
        </div>
      ))}

      <div style={{ marginTop: 10, whiteSpace: "pre-wrap" }}>{msg}</div>

      {campaign && (
        <div style={{ marginTop: 12, padding: 10, background: "#111", color: "#0f0", borderRadius: 8 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Summons / Campaign Payload</div>
          <pre style={{ margin: 0 }}>{JSON.stringify(campaign, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
