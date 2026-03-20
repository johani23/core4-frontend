import React, { useState } from "react";

export default function ConvertToDemandCTA({
  likesCount,
  featureText,
  normalizedFeatures,
}) {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const THRESHOLD = 30;

  if (likesCount < THRESHOLD || done) return null;

  async function convert() {
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/market-intentions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          feature_text: featureText,
          normalized_features: normalizedFeatures,
          target_price: 0,          // hint فقط الآن
          max_price: 0,
          time_horizon: "soon",
          buyer_cluster: "tribe_auto",
        }),
      });

      if (!res.ok) throw new Error("Failed to create demand");

      setDone(true);
      alert("✅ تم تحويل الاهتمام إلى طلب سوق — يمكنك الآن رؤيته في مركز التاجر");
    } catch (e) {
      alert("❌ لم يتم التحويل. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6 rounded-xl border bg-green-50 p-4">
      <div className="mb-2 font-semibold text-green-800">
        يوجد اهتمام حقيقي 👀
      </div>
      <div className="mb-4 text-sm text-green-700">
        {likesCount} مهتم — هل تحب عرض هذا الطلب على التجار؟
      </div>

      <button
        onClick={convert}
        disabled={loading}
        className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
      >
        {loading ? "جارٍ التحويل..." : "🔁 حوّل الاهتمام إلى طلب سوق"}
      </button>
    </div>
  );
}
