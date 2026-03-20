// ============================================================================
// 🧪 TribeAudit — Governor-only audit input (NO DISCUSSION)
// ============================================================================

import React, { useState } from "react";

export default function TribeAudit() {
  const [scores, setScores] = useState({
    contextual_utility: 3,
    mobility_cost: 3,
    longevity: 3,
    regret_risk: 3,
    integrity: 3,
    value_per_year: 3,
  });

  function update(key, value) {
    setScores({ ...scores, [key]: Number(value) });
  }

  async function submit() {
    await fetch("/api/tribes/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tribe_id: "digital_nomads",
        product_id: "REPLACE_ME",
        scores,
      }),
    });

    alert("Audit submitted");
  }

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-xl font-bold mb-4">Tribe Audit — Digital Nomads</h1>

      {Object.keys(scores).map((k) => (
        <div key={k} className="mb-3">
          <label className="block text-sm mb-1">{k}</label>
          <input
            type="range"
            min="1"
            max="5"
            value={scores[k]}
            onChange={(e) => update(k, e.target.value)}
            className="w-full"
          />
        </div>
      ))}

      <button
        onClick={submit}
        className="mt-4 px-4 py-2 bg-emerald-600 rounded"
      >
        Submit Audit
      </button>
    </div>
  );
}
