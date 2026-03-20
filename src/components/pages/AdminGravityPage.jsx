import React, { useState } from "react";
import { api } from "../../api/client.ts";

export default function AdminGravityPage() {
  const [category, setCategory] = useState("fitness");
  const [gt, setGt] = useState(0.55);
  const [out, setOut] = useState("");

  async function save() {
    await api("/gravity-admin/config", { method:"POST", body: JSON.stringify({
      category, gt_threshold: Number(gt), w_rho: 0.45, w_vn: 0.30, w_cc: 0.25
    })});
    setOut("Saved ✅");
  }

  async function evalNow() {
    const r = await api(`/gravity-admin/evaluate/${encodeURIComponent(category)}`, { method:"POST" });
    setOut(JSON.stringify(r, null, 2));
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  }

  return (
    <div style={{ padding: 20, maxWidth: 900 }}>
      <div style={{ display:"flex", justifyContent:"space-between" }}>
        <h2>Gravity Admin</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <div style={{ border:"1px solid #ddd", padding:12, borderRadius:8 }}>
        <h4>Category Config</h4>
        <div style={{ display:"flex", gap:10 }}>
          <select value={category} onChange={(e)=>setCategory(e.target.value)}>
            <option value="fitness">fitness</option>
            <option value="gadgets">gadgets</option>
            <option value="food">food</option>
          </select>
          <input value={gt} onChange={(e)=>setGt(e.target.value)} />
          <button onClick={save}>Save</button>
          <button onClick={evalNow}>Evaluate Now</button>
        </div>
      </div>

      <pre style={{ marginTop: 12, background:"#111", color:"#0f0", padding:12, borderRadius:8 }}>
        {out}
      </pre>
      <p style={{opacity:0.8}}>
        Tip: login as user, create commitments + likes, then evaluate. If Gᵢ ≥ Gₜ you will generate a Summons for the seeded merchant.
      </p>
    </div>
  );
}
