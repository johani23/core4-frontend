import React, { useState } from "react";
import DCTBuyerView from "./DCTBuyerView";
import DCTMerchantView from "./DCTMerchantView";
import DCTTribeLeaderView from "./DCTTribeLeaderView";

export default function DCTLab() {
  const [tab, setTab] = useState("buyer");

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ marginBottom: 8 }}>DCT Lab — End-to-End Test Harness</h2>
      <p style={{ opacity: 0.8, marginTop: 0 }}>
        Test A (Demand Signal) → B (Auto Campaign) → C (Amplify) and watch the numbers move.
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button onClick={() => setTab("buyer")}>A) Buyer/Audience</button>
        <button onClick={() => setTab("merchant")}>B) Merchant</button>
        <button onClick={() => setTab("leader")}>C) Tribe Leader</button>
      </div>

      {tab === "buyer" && <DCTBuyerView />}
      {tab === "merchant" && <DCTMerchantView />}
      {tab === "leader" && <DCTTribeLeaderView />}
    </div>
  );
}
