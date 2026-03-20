// ============================================================================
// 💚 Core4.AI – MerchantHome (Decision Engine Surface)
// NOT a menu → Intelligent decision layer
// ============================================================================

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BackToMerchant from "@/components/common/BackToMerchant";

import {
  FireIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline";

export default function MerchantHome() {
  const navigate = useNavigate();

  // 🔥 simulated market intelligence (replace later with API)
  const market = {
    demandLevel: "مرتفع",
    trendingProduct: "لابتوب RTX 4070",
    buyersToday: 48,
    unlockProgress: 92,
    recommendation: "إطلاق حملة الآن",
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 space-y-10" dir="rtl">

      <BackToMerchant />

      {/* ===================================================== */}
      {/* HEADER */}
      {/* ===================================================== */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-extrabold text-emerald-600">
          سطح القرار
        </h1>

        <p className="text-gray-600 mt-3 text-lg">
          السوق يتحدث — اتخذ القرار المناسب الآن
        </p>
      </motion.div>

      {/* ===================================================== */}
      {/* 🔥 MARKET PULSE */}
      {/* ===================================================== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-l from-emerald-50 to-white border border-emerald-200 rounded-2xl p-6 shadow-sm"
      >
        <div className="flex justify-between items-center">

          <div className="text-right">
            <div className="text-sm text-gray-500">
              حالة السوق
            </div>

            <div className="text-2xl font-bold text-gray-900 mt-1">
              {market.demandLevel} 🔥
            </div>

            <div className="text-sm text-gray-600 mt-2">
              {market.buyersToday} مشترٍ اليوم
            </div>
          </div>

          <div className="bg-emerald-100 p-3 rounded-xl">
            <ArrowTrendingUpIcon className="w-6 h-6 text-emerald-600" />
          </div>
        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="text-sm text-gray-600 mb-2">
            تقدم أقرب حملة لفك القفل
          </div>

          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-red-400"
              style={{ width: `${market.unlockProgress}%` }}
            />
          </div>

          <div className="text-xs text-gray-500 mt-1 text-left">
            {market.unlockProgress}%
          </div>
        </div>
      </motion.div>

      {/* ===================================================== */}
      {/* ⚡ RECOMMENDED ACTION */}
      {/* ===================================================== */}
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white border-2 border-emerald-500 rounded-2xl p-6 shadow-md"
      >
        <div className="flex justify-between items-center">

          <div className="text-right">
            <div className="text-sm text-gray-500">
              التوصية الذكية
            </div>

            <div className="text-xl font-bold text-gray-900 mt-1">
              {market.recommendation}
            </div>

            <div className="text-sm text-gray-600 mt-2">
              الطلب مرتفع على {market.trendingProduct}
            </div>
          </div>

          <div className="bg-emerald-500 p-3 rounded-xl">
            <BoltIcon className="w-6 h-6 text-white" />
          </div>
        </div>

        <button
          onClick={() => navigate("/merchant/campaigns")}
          className="mt-5 w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition"
        >
          تنفيذ الآن
        </button>
      </motion.div>

      {/* ===================================================== */}
      {/* 🧭 ACTION PATHS */}
      {/* ===================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* New Product */}
        <ActionCard
          title="إدخال منتج جديد"
          desc="ابدأ من الطلب قبل العرض"
          icon="🆕"
          color="green"
          onClick={() => navigate("/merchant/product-wizard")}
        />

        {/* Products */}
        <ActionCard
          title="إدارة المنتجات"
          desc="راجع الأداء واطلق حملات"
          icon="📦"
          color="blue"
          onClick={() => navigate("/merchant/products")}
        />

        {/* Campaigns */}
        <ActionCard
          title="الحملات"
          desc="تحكم في السوق الحالي"
          icon="📣"
          color="purple"
          onClick={() => navigate("/merchant/campaigns")}
        />
      </div>

    </div>
  );
}

// ============================================================================
// Reusable Card
// ============================================================================

function ActionCard({ title, desc, icon, color, onClick }) {
  const colors = {
    green: "from-emerald-500 to-emerald-600",
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className={`p-6 rounded-2xl text-white bg-gradient-to-l ${colors[color]} shadow-lg text-right`}
    >
      <div className="text-2xl mb-2">{icon}</div>

      <div className="text-lg font-bold">{title}</div>

      <div className="text-sm opacity-90 mt-1">
        {desc}
      </div>
    </motion.button>
  );
}