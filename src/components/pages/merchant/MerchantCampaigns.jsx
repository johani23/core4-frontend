// ============================================================================
// 💚 Core4.AI – MerchantCampaigns (v2)
// Campaign Decision Engine (Demand → Strategy → Execution)
// ============================================================================

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiZap,
  FiTarget,
  FiUsers,
  FiTrendingUp,
  FiBarChart2,
} from "react-icons/fi";

export default function MerchantCampaigns() {
  const [objective, setObjective] = useState("");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);

  // 🔥 Demand context (replace with API later)
  const demand = {
    product: "RTX 4070 Laptop",
    buyers: 128,
    unlockTarget: 200,
    progress: 64,
    momentum: "متسارع",
  };

  const CAMPAIGN_TYPES = {
    new: "إطلاق منتج جديد",
    reinforce: "تعزيز المبيعات",
    awareness: "رفع الوعي",
  };

  async function generatePlan() {
    if (!objective) return;

    setLoading(true);

    setTimeout(() => {
      setPlan({
        objective: CAMPAIGN_TYPES[objective],
        tribe: "Tech Enthusiasts",
        message: "أفضل أداء للألعاب بسعر جماعي غير مسبوق",
        strategy: "إطلاق حملة خلال 48 ساعة مع صناع محتوى تقني",
        kpis: ["CTR 3.2%", "Conversion 18%"],
      });

      setLoading(false);
    }, 800);
  }

  return (
    <div className="space-y-10">

      {/* ================= DEMAND FIRST ================= */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-4">إشارة السوق الحالية</h2>

        <div className="flex justify-between items-center">

          <div className="text-right">
            <div className="text-sm text-gray-500">المنتج</div>
            <div className="text-lg font-bold">{demand.product}</div>

            <div className="text-sm mt-2 text-gray-600">
              {demand.buyers} مهتم
            </div>
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-500">الزخم</div>
            <div className="text-green-600 font-bold">
              {demand.momentum}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="text-sm mb-1">
            التقدم نحو فك القفل
          </div>

          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500"
              style={{ width: `${demand.progress}%` }}
            />
          </div>

          <div className="text-xs text-gray-500 mt-1">
            {demand.buyers} / {demand.unlockTarget}
          </div>
        </div>
      </div>

      {/* ================= OBJECTIVE ================= */}
      <div className="bg-gray-50 p-6 rounded-2xl border">
        <h2 className="font-bold mb-4 flex items-center gap-2">
          <FiTarget /> اختر هدف الحملة
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {Object.entries(CAMPAIGN_TYPES).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setObjective(key)}
              className={`p-4 rounded-xl font-bold border ${
                objective === key
                  ? "bg-green-600 text-white"
                  : "bg-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={generatePlan}
          disabled={!objective || loading}
          className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl font-bold"
        >
          {loading ? "جارٍ التحليل..." : "توليد الخطة"}
        </button>
      </div>

      {/* ================= PLAN ================= */}
      {plan && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >

          <Card title="هدف الحملة">
            {plan.objective}
          </Card>

          <Card title="القبيلة المستهدفة">
            {plan.tribe}
          </Card>

          <Card title="الرسالة التسويقية">
            {plan.message}
          </Card>

          <Card title="الاستراتيجية">
            {plan.strategy}
          </Card>

          <Card title="KPIs">
            {plan.kpis.map((k, i) => (
              <div key={i}>• {k}</div>
            ))}
          </Card>

        </motion.div>
      )}
    </div>
  );
}

// ============================================================================

function Card({ title, children }) {
  return (
    <div className="bg-white border p-6 rounded-xl shadow-sm">
      <h3 className="font-bold mb-2">{title}</h3>
      <div className="text-gray-700">{children}</div>
    </div>
  );
}