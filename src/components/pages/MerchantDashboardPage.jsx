import React, { useEffect, useState } from "react";
import { api } from "../../api/client.ts";

export default function MerchantDashboardPage() {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");

  async function load() {
    const r = await api("/merchant/summons");
    setItems(r);
  }

  useEffect(()=>{ load(); }, []);

  async function accept(id) {
    await api(`/merchant/summons/${id}/accept`, { method:"POST" });
    setMsg("Accepted ✅ (Execution confirmed)");
    load();
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  }

  return (
    <div style={{ padding: 20, maxWidth: 1000 }}>
      <div style={{ display:"flex", justifyContent:"space-between" }}>
        <h2>Merchant Summons Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <p style={{opacity:0.9}}>
        This is an <b>Execution Order</b>, not a marketing report.
      </p>

      <div style={{ marginBottom: 10, whiteSpace:"pre-wrap" }}>{msg}</div>

      {items.map(s => (
        <div key={s.id} style={{ border:"1px solid #ddd", padding:12, borderRadius:8, marginBottom:12 }}>
          <div style={{ fontSize:12, opacity:0.8 }}>
            Summons #{s.id} • {new Date(s.created_at).toLocaleString()} • Status: {s.status}
          </div>

          <table style={{ width:"100%", marginTop:8, borderCollapse:"collapse" }}>
            <tbody>
              <tr><td style={{ width:240, padding:6, borderBottom:"1px solid #eee" }}><b>Category</b></td><td style={{ padding:6, borderBottom:"1px solid #eee" }}>{s.category}</td></tr>
              <tr><td style={{ padding:6, borderBottom:"1px solid #eee" }}><b>Market Size</b></td><td style={{ padding:6, borderBottom:"1px solid #eee" }}>{s.market_size_units} Verified Committed Units</td></tr>
              <tr><td style={{ padding:6, borderBottom:"1px solid #eee" }}><b>Fixed Price Point</b></td><td style={{ padding:6, borderBottom:"1px solid #eee" }}>${s.fixed_price_point}</td></tr>
              <tr><td style={{ padding:6, borderBottom:"1px solid #eee" }}><b>Conversion Probability</b></td><td style={{ padding:6, borderBottom:"1px solid #eee" }}>{s.conversion_probability}%</td></tr>
              <tr><td style={{ padding:6, borderBottom:"1px solid #eee" }}><b>Leakage Risk</b></td><td style={{ padding:6, borderBottom:"1px solid #eee" }}>{s.leakage_risk}</td></tr>
              <tr><td style={{ padding:6, borderBottom:"1px solid #eee" }}><b>Window</b></td><td style={{ padding:6, borderBottom:"1px solid #eee" }}>{s.window_hours} hours</td></tr>
            </tbody>
          </table>

          {s.status === "SENT" && (
            <button onClick={()=>accept(s.id)} style={{ marginTop:10 }}>
              Fulfill Demand Now
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
