// ============================================================================
// 💚 Core4.AI – CampaignSummary.jsx
// FINAL Decision Audit Page
// No inputs • No recalculation • No promises
// ============================================================================

import React, { useEffect, useState } from "react";
import BackToMerchant from "@/components/common/BackToMerchant";

export default function CampaignSummary() {
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);

  const campaignId = new URLSearchParams(window.location.search).get("id");

  // --------------------------------------------------------------------------
  // Load campaign (Decision Log)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!campaignId) return;

    async function loadCampaign() {
      try {
        const res = await fetch(`/api/merchant/campaigns/${campaignId}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        setCampaign(data);
      } catch (err) {
        console.error("Failed to load campaign:", err);
      } finally {
        setLoading(false);
      }
    }

    loadCampaign();
  }, [campaignId]);

  if (!campaignId)
    return <Msg text="❗ لا يوجد معرف حملة في الرابط." />;

  if (loading)
    return <Msg text="⏳ جاري تحميل ملخص القرار…" />;

  if (!campaign)
    return <Msg text="❗ لم يتم العثور على الحملة." />;

  const product = campaign.product || {};
  const valueContext = campaign.value_context || [];
  const demandState = campaign.demand_state || "غير محدد";

  return (
    <div className="max-w-5xl mx-auto p-6" dir="rtl">
      <BackToMerchant />

      <h1 className="text-3xl font-extrabold mb-8">
        ملخص قرار الإطلاق
      </h1>

      {/* PRODUCT */}
      <Box title="📦 المنتج">
        <p><b>الاسم:</b> {product.name}</p>
        <p><b>الفئة:</b> {product.category}</p>
        <p><b>السعر الحالي:</b> {product.price}</p>
      </Box>

      {/* DEMAND */}
      <Box title="🎯 حالة الطلب">
        <p className="text-lg font-semibold">
          {demandState === "early" && "🔴 مبكر — لا توجد إشارات كافية بعد"}
          {demandState === "emerging" && "🟡 ناشئ — يوجد اهتمام أولي"}
          {demandState === "validated" && "🟢 متحقق — يوجد طلب واضح"}
          {demandState === "غير محدد" && "غير محددة"}
        </p>

        <p className="text-xs text-gray-500 mt-2">
          *تم تحديد حالة الطلب خلال رحلة إعداد المنتج.*
        </p>
      </Box>

      {/* VALUE CONTEXT */}
      {valueContext.length > 0 && (
        <Box title="🧠 سياق القيمة المعتمد">
          <div className="flex flex-wrap gap-2">
            {valueContext.map((v, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-gray-100 text-sm"
              >
                {v}
              </span>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-3">
            *يُستخدم هذا السياق لتفسير القرار، وليس لفرض تسعير.*
          </p>
        </Box>
      )}

      {/* CHANNEL */}
      <Box title="📣 قناة التنفيذ">
        <p className="text-lg font-semibold">
          {campaign.channel}
        </p>
        <p className="text-xs text-gray-500 mt-2">
          *تم اختيار القناة بقرار من التاجر.*
        </p>
      </Box>

      {/* FINAL NOTE */}
      <div className="text-center mt-10">
        <p className="text-lg font-bold text-green-700">
          ✔ تم تسجيل قرار الإطلاق بنجاح.
        </p>
        <p className="text-sm text-gray-600 mt-2">
          يمكن مراجعة الأداء لاحقًا من لوحة التحليلات دون تعديل هذا القرار.
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// UI Helpers
// ---------------------------------------------------------------------------
function Box({ title, children }) {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-6 mb-6">
      <h2 className="font-bold mb-3">{title}</h2>
      {children}
    </div>
  );
}

function Msg({ text }) {
  return (
    <div className="text-center mt-20 text-gray-600 text-lg">
      {text}
    </div>
  );
}
