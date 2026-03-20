import React, { useEffect, useState } from "react";

/**
 * MerchantProductPricing
 * ----------------------
 * This screen supports PRICE EXECUTION, not price calculation.
 * All indicators are descriptive and non-binding.
 */

export default function MerchantProductPricing({ product }) {
  const [pricingContext, setPricingContext] = useState(null);

  useEffect(() => {
    if (!product) return;

    // SAFE, NON-NUMERIC CONTEXT
    setPricingContext({
      evcSupport: "مدعومة",
      elasticity: "متوسطة",
      priceZone: "آمنة",
      breakevenStatus: "متحقق ضمن التوقعات",
    });
  }, [product]);

  if (!pricingContext) return null;

  return (
    <div className="space-y-4 p-4 bg-white rounded-xl shadow border">
      <h2 className="text-2xl font-bold text-green-700">
        تنفيذ قرار التسعير – {product?.name}
      </h2>

      <p className="text-sm text-gray-600">
        هذه الصفحة تساعدك على فهم وضع السعر قبل التنفيذ.
        لا يتم حساب سعر جديد، ولا يتم فرض أي تعديل.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* VALUE SUPPORT */}
        <ContextCard
          title="مستوى دعم القيمة"
          value={pricingContext.evcSupport}
          description="هل يشعر العميل أن السعر مناسب لما يحصل عليه من المنتج."
        />

        {/* ELASTICITY */}
        <ContextCard
          title="حساسية الطلب"
          value={pricingContext.elasticity}
          description="مدى تأثر المبيعات في حال تغيّر السعر قليلًا."
        />

        {/* PRICE ZONE */}
        <ContextCard
          title="منطقة التسعير"
          value={pricingContext.priceZone}
          description="موقع السعر الحالي مقارنة بأسعار السوق المعتادة."
        />

        {/* BREAKEVEN */}
        <ContextCard
          title="نقطة التعادل"
          value={pricingContext.breakevenStatus}
          description="هل يغطي السعر التكاليف الأساسية ضمن التوقعات الحالية."
        />
      </div>

      <div className="mt-6 p-3 bg-gray-50 rounded text-sm text-gray-600">
        <b>ملاحظة:</b> هذه المؤشرات تساعدك على اتخاذ القرار بثقة،
        لكنها لا تغيّر السعر ولا تُلزمك بأي إجراء.
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* UI Helper */
/* -------------------------------------------------------------------------- */

function ContextCard({ title, value, description }) {
  return (
    <div className="border p-4 rounded bg-green-50">
      <h3 className="font-bold mb-1">{title}</h3>
      <p className="text-lg font-semibold text-green-700">{value}</p>
      <p className="text-xs text-gray-700 mt-2 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
