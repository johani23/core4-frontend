// ============================================================================
// 💚 Core4.AI – InfluencerSelection (SAFE MODE)
// Influencer Selection = Merchant Choice
// AI provides DEMAND CONTEXT ONLY (No auto-pick, no promises)
// ============================================================================

import React, { useEffect, useState } from "react";
import BackToMerchant from "@/components/common/BackToMerchant";

export default function InfluencerSelection() {
  const [product, setProduct] = useState(null);
  const [demandContext, setDemandContext] = useState(null);

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("product");

  // --------------------------------------------------------------------------
  // Load product + demand alignment context
  // --------------------------------------------------------------------------
  useEffect(() => {
    async function load() {
      try {
        if (productId) {
          const res = await fetch(`/api/merchant/products/${productId}`);
          if (res.ok) setProduct(await res.json());

          const ctxRes = await fetch(`/api/pricing/context`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ product_id: productId }),
          });

          if (ctxRes.ok) {
            const ctx = await ctxRes.json();
            setDemandContext(ctx);
          }
        }
      } catch {
        setProduct(null);
        setDemandContext(null);
      }
    }

    load();
  }, [productId]);

  if (!product)
    return (
      <div className="text-center text-gray-600 mt-16">
        جاري تحميل المنتج…
      </div>
    );

  // --------------------------------------------------------------------------
  // UI
  // --------------------------------------------------------------------------
  return (
    <div className="max-w-5xl mx-auto p-6" dir="rtl">
      <BackToMerchant />

      <h1 className="text-3xl font-extrabold mb-8">
        اختيار قناة المؤثرين
      </h1>

      <div className="bg-purple-50 border p-6 rounded-xl">
        <h2 className="font-bold text-purple-700 text-xl mb-2">
          توافق الطلب حسب الجمهور
        </h2>

        <p className="text-sm text-gray-700">
          تشير مؤشرات الطلب إلى أن أعلى استجابة متوقعة تظهر ضمن
          <b> محتوى المؤثرين</b> لهذه الفئة من المنتجات.
        </p>

        <p className="text-xs text-gray-500 mt-2">
          *هذه المعلومة مرجعية فقط لدعم اختيار القناة،  
          ولا تمثل توصية بمؤثر معيّن أو وعدًا بالأداء.*
        </p>
      </div>

      <div className="mt-6 bg-white border rounded-xl p-6">
        <h3 className="font-bold mb-2">اختيارك</h3>
        <p className="text-sm text-gray-600">
          يمكنك اختيار أي مؤثر أو قناة ترويجية تراها مناسبة،
          بناءً على خبرتك أو استراتيجيتك التسويقية.
        </p>

        <button
          className="btn-green mt-4 px-6 py-2"
          onClick={() => {
            alert("✔ يمكنك المتابعة لاختيار المؤثر من قائمتك.");
          }}
        >
          المتابعة لاختيار المؤثر
        </button>
      </div>
    </div>
  );
}
