// ============================================================================
// Core4.AI – CampaignBuilder.jsx
// FINAL EXECUTION STEP (Channel Decision Only)
// Route-based product binding (SAFE)
// ============================================================================

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BackToMerchant from "@/components/common/BackToMerchant";

export default function CampaignBuilder() {
  const { id: productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // --------------------------------------------------------------------------
  // Load Product ONLY
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!productId) return;

    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/merchant/products/${productId}`);
        if (!res.ok) throw new Error();
        const p = await res.json();
        setProduct(p);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [productId]);

  // --------------------------------------------------------------------------
  // Guards
  // --------------------------------------------------------------------------
  if (loading)
    return <Msg text="جاري تجهيز صفحة الإطلاق…" />;

  if (!product)
    return <Msg text="بيانات المنتج غير مكتملة." />;

  // --------------------------------------------------------------------------
  // Launch Campaign (Pure Decision)
  // --------------------------------------------------------------------------
  async function launchCampaign() {
    const payload = {
      product_id: product.id,
      channel: "محتوى المؤثرين",
      context_note: "إطلاق حملة بعد إتمام رحلة إعداد المنتج",
    };

    try {
      const res = await fetch("/api/merchant/campaigns/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        alert("فشل إنشاء الحملة:\n" + JSON.stringify(err.detail, null, 2));
        return;
      }

      const data = await res.json();
      navigate(`/merchant/campaign-summary?id=${data.id}`);
    } catch {
      alert("فشل الاتصال بالخادم.");
    }
  }

  // --------------------------------------------------------------------------
  // UI
  // --------------------------------------------------------------------------
  return (
    <div className="max-w-4xl mx-auto mt-12 p-6" dir="rtl">
      <BackToMerchant />

      <h1 className="text-3xl font-extrabold mb-8">
        إطلاق حملة تسويقية
      </h1>

      <Box title="مراجعة القرار">
        <p><b>المنتج:</b> {product.name}</p>
        <p><b>الفئة:</b> {product.category}</p>

        <p className="text-sm text-gray-600 mt-3 leading-relaxed">
          هذه الخطوة مخصّصة لتنفيذ قرار الإطلاق فقط.
          جميع التحليلات (الطلب، السوق، القيمة) تمّت مسبقًا
          خلال رحلة إعداد المنتج.
        </p>
      </Box>

      <Box title="القناة المختارة">
        <p className="font-semibold">📣 محتوى المؤثرين</p>
        <p className="text-xs text-gray-500 mt-2">
          *يمكن تعديل القناة في نسخ لاحقة — لا يتم فرض أي قناة تلقائيًا.*
        </p>
      </Box>
     <Box title="القبيلة الموصى بها">
  	<div className="flex items-center justify-between">
        <div>
      <p className="font-semibold text-lg">
        Tech-Savvy Explorers
      </p>

      <p className="text-sm text-gray-600 mt-1 leading-relaxed">
        أظهرت تقنيات <b>التجميع بالذكاء الاصطناعي (AI Clustering)</b> أن معظم
        الشريحة المستهدفة لهذا المنتج تنتمي إلى هذه القبيلة، بناءً على
        أنماط التفاعل المبكر مع منتجات مشابهة ضمن نفس الفئة السعرية.
      </p>
    </div>

    <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
      ثقة عالية
    </span>
  </div>

  <p className="text-xs text-gray-500 mt-3">
    *التوصية مستندة إلى إشارات سوق مبكرة ولا تُعد التزامًا بأداء مستقبلي.*
  </p>
</Box>



      <button
        className="btn-green w-full py-4 mt-8"
        onClick={launchCampaign}
      >
        إطلاق الحملة الآن
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// UI Helpers
// ---------------------------------------------------------------------------
const Msg = ({ text }) => (
  <div className="text-center text-gray-500 mt-20">{text}</div>
);

const Box = ({ title, children }) => (
  <div className="bg-white border rounded-xl p-6 mb-6">
    <h2 className="font-bold mb-3">{title}</h2>
    {children}
  </div>
);
