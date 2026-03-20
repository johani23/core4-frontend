// ============================================================================
// 💚 Core4.AI – MerchantCampaignDetail
// Campaign Control Room (Demand → Unlock → Decision → Action)
// ============================================================================

import { useState } from "react";
import { motion } from "framer-motion";

export default function MerchantCampaignDetail() {

  // 🔥 Replace with API later
  const campaign = {
    product: "RTX 4070 Gaming Laptop",
    basePrice: 5200,
    currentPrice: 4699,
    buyers: 128,
    nextUnlock: 200,
    unlockPrice: 4499,
    momentum: "متسارع",
    revenuePotential: "مرتفع",
  };

  const percent = Math.min(
    100,
    Math.round((campaign.buyers / campaign.nextUnlock) * 100)
  );

  const [actionLoading, setActionLoading] = useState(false);

  function handleBoost() {
    setActionLoading(true);

    setTimeout(() => {
      alert("تم تعزيز الحملة 🚀");
      setActionLoading(false);
    }, 800);
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-extrabold text-emerald-600">
          غرفة التحكم بالحملة
        </h1>

        <p className="text-gray-600 mt-2">
          {campaign.product}
        </p>
      </div>

      {/* ================= DEMAND BLOCK ================= */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">

        <div className="flex justify-between items-center">

          <div className="text-right">
            <div className="text-sm text-gray-500">عدد المشترين</div>
            <div className="text-2xl font-bold text-gray-900">
              {campaign.buyers}
            </div>
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-500">الزخم</div>
            <div className="text-green-600 font-bold">
              {campaign.momentum}
            </div>
          </div>

        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="text-sm text-gray-600 mb-2">
            التقدم نحو فك القفل
          </div>

          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="text-xs text-gray-500 mt-1">
            {campaign.buyers} / {campaign.nextUnlock}
          </div>
        </div>

      </div>

      {/* ================= PRICING ================= */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">

        <h2 className="font-bold mb-4">التسعير الحالي</h2>

        <div className="flex justify-between items-center">

          <div className="text-right">
            <div className="text-sm text-gray-500">السعر الحالي</div>
            <div className="text-2xl font-bold text-emerald-600">
              {campaign.currentPrice} ريال
            </div>
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-500">السعر بعد فك القفل</div>
            <div className="text-xl font-bold text-gray-900">
              {campaign.unlockPrice} ريال
            </div>
          </div>

        </div>

      </div>

      {/* ================= DECISION BOX ================= */}
      <motion.div
        initial={{ scale: 0.98 }}
        animate={{ scale: 1 }}
        className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl"
      >
        <h2 className="font-bold text-lg mb-3">
          التوصية
        </h2>

        <p className="text-gray-700">
          الحملة قريبة من فك القفل. زيادة الزخم الآن قد تؤدي إلى تحقيق
          السعر المستهدف خلال 24 ساعة.
        </p>

        <button
          onClick={handleBoost}
          disabled={actionLoading}
          className="mt-5 w-full bg-emerald-600 text-white py-3 rounded-xl font-bold"
        >
          {actionLoading ? "جارٍ التنفيذ..." : "تعزيز الحملة 🚀"}
        </button>
      </motion.div>

      {/* ================= METRICS ================= */}
      <div className="grid md:grid-cols-2 gap-6">

        <MetricCard
          title="فرصة الإيراد"
          value={campaign.revenuePotential}
        />

        <MetricCard
          title="نسبة التقدم"
          value={`${percent}%`}
        />

      </div>

    </div>
  );
}

// ============================================================================

function MetricCard({ title, value }) {
  return (
    <div className="bg-white border p-6 rounded-xl shadow-sm">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-xl font-bold mt-1">{value}</div>
    </div>
  );
}