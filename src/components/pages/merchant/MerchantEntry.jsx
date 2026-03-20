// ============================================================================
// 💚 Core4.AI – MerchantEntry (Investor-First Decision Hub)
// Purpose: First impression for merchants & investors
// ============================================================================

import React from "react";
import { motion } from "framer-motion";

export default function MerchantEntry() {
  return (
    <div
      className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6"
      dir="rtl"
    >
      {/* -------------------------------------------------- */}
      {/* HERO */}
      {/* -------------------------------------------------- */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-extrabold text-gray-900 mb-4"
      >
        مرحبًا بك في <span className="text-green-600">Core4.AI</span>
      </motion.h1>

      <p className="text-gray-600 max-w-2xl text-lg leading-relaxed mb-12">
        منصة قرارات ذكية للتجار — تساعدك على فهم الطلب، اختبار الجدوى،
        ثم الإطلاق بثقة مدعومة بالذكاء الاصطناعي.
      </p>

      {/* -------------------------------------------------- */}
      {/* DECISION CARDS */}
      {/* -------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">

        {/* ADD PRODUCT */}
        <DecisionCard
          title="إطلاق منتج جديد"
          subtitle="ابدأ من الصفر"
          desc="أضف منتجًا جديدًا، حلّل الطلب المتوقع، ثم قرر الإطلاق."
          cta="إضافة منتج"
          to="/merchant/add-product"
        />

        {/* DEMAND SIGNALS */}
        <DecisionCard
          title="مراجعة إشارات الطلب"
          subtitle="قبل أي التزام"
          desc="اطّلع على مؤشرات الطلب والسوق قبل اتخاذ قرار التسعير أو الحملة."
          cta="عرض الإشارات"
          to="/merchant/demand-signals"
          highlight
        />

        {/* MANAGE PRODUCTS */}
        <DecisionCard
          title="إدارة منتجات قائمة"
          subtitle="تحسين الأداء"
          desc="راجع منتجاتك الحالية، التسعير، والحملات النشطة."
          cta="إدارة المنتجات"
          to="/merchant/products"
        />

      </div>

      {/* -------------------------------------------------- */}
      {/* FOOTNOTE */}
      {/* -------------------------------------------------- */}
      <p className="text-xs text-gray-400 mt-10">
        يمكنك الانتقال بين هذه المسارات في أي وقت حسب مرحلة منتجك.
      </p>
    </div>
  );
}

function DecisionCard({ title, subtitle, desc, cta, to, highlight }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`rounded-2xl border p-6 shadow-sm text-right transition
        ${
          highlight
            ? "border-green-500 bg-green-50"
            : "border-gray-200 bg-white"
        }`}
    >
      <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 mb-3">{subtitle}</p>
      <p className="text-sm text-gray-700 leading-relaxed mb-6">{desc}</p>

      <button
        onClick={() => (window.location.href = to)}
        className={`w-full py-3 rounded-lg font-medium transition
          ${
            highlight
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-gray-900 text-white hover:bg-black"
          }`}
      >
        {cta}
      </button>
    </motion.div>
  );
}
