// ============================================================================
// 💚 Core4.AI – ValueContextSection
// Category-aware • EVC-safe • No pricing enforcement
// ============================================================================

import React from "react";

// ---------------------------------------------------------------------------
// Value context options by product category
// ---------------------------------------------------------------------------
const VALUE_CONTEXT_BY_CATEGORY = {
  home: [
    "اعتمادية التشغيل",
    "كفاءة الطاقة",
    "سهولة الصيانة",
    "خدمة ما بعد البيع",
    "عمر افتراضي أطول",
  ],
  electronics: [
    "أداء ثابت",
    "توافق تقني",
    "دعم فني",
    "تحديثات مستقبلية",
  ],
  fashion: [
    "تصميم عصري",
    "راحة الاستخدام",
    "خامة مميزة",
    "هوية العلامة التجارية",
  ],
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function ValueContextSection({
  category,
  selectedContext = [],
  onChange,
}) {
  const options = VALUE_CONTEXT_BY_CATEGORY[category] || [];

  function toggleOption(option) {
    if (selectedContext.includes(option)) {
      onChange(selectedContext.filter((o) => o !== option));
    } else {
      onChange([...selectedContext, option]);
    }
  }

  return (
    <div className="bg-white border rounded-xl p-6 mb-6" dir="rtl">
      {/* ---------------------------------------------------------- */}
      {/* Header */}
      {/* ---------------------------------------------------------- */}
      <h2 className="text-xl font-bold mb-2">
        سياق القيمة (مطلوب عند تفعيل تقييم EVC)
      </h2>

      <p className="text-sm text-gray-600 mb-4 leading-relaxed">
        يُستخدم سياق القيمة لتحديد عناصر المنفعة التي يدركها العميل، وهو الأساس
        الذي يُبنى عليه تقييم القيمة الاقتصادية (EVC) عند تفعيله.
        <br />
        في حال عدم تحديد سياق قيمة، يتم عرض EVC بشكل وصفي فقط دون أي حسابات
        رقمية أو استنتاجات سعرية.
      </p>

      {/* ---------------------------------------------------------- */}
      {/* Options */}
      {/* ---------------------------------------------------------- */}
      <div className="flex flex-wrap gap-3 mb-4">
        {options.map((option) => {
          const active = selectedContext.includes(option);

          return (
            <button
              key={option}
              type="button"
              onClick={() => toggleOption(option)}
              className={`px-4 py-2 rounded-full border text-sm transition
                ${
                  active
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-gray-50 text-gray-800 hover:bg-gray-100"
                }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* ---------------------------------------------------------- */}
      {/* Helper note */}
      {/* ---------------------------------------------------------- */}
      <p className="text-xs text-gray-500">
        اختيار سياق القيمة لا يفرض أي تعديل سعري، لكنه يمكّن النظام من تفسير
        القرار التسويقي بدقة أعلى عند تفعيل تقييم EVC.
      </p>
    </div>
  );
}
