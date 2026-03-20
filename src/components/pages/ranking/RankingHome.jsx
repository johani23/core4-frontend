import React from "react";
import { useNavigate } from "react-router-dom";

const RankingHome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white px-6 py-10">
      
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          🔥 ترتيب التأثير (AI)
        </h1>
        <p className="text-zinc-400 max-w-2xl">
          قياس مبكّر لتأثير المحتوى البصري.  
          هذا الترتيب تقديري ويتطوّر مع الوقت.
        </p>
      </div>

      {/* Primary Actions */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        
        {/* Upload Card */}
        <div className="rounded-2xl border border-zinc-700 bg-zinc-900 p-6 hover:border-purple-500 transition">
          <h2 className="text-xl font-semibold mb-2">➕ ارفع صورة</h2>
          <p className="text-zinc-400 mb-4">
            اختبر تأثير صورتك داخل سياق واضح  
            (منتج، طعام، مشهد، أو زي).
          </p>
          <button
            onClick={() => navigate("/ranking/upload")}
            className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition"
          >
            ابدأ التحليل
          </button>
        </div>

        {/* Explore Card */}
        <div className="rounded-2xl border border-zinc-700 bg-zinc-900 p-6 hover:border-cyan-500 transition">
          <h2 className="text-xl font-semibold mb-2">👀 استكشف التأثير</h2>
          <p className="text-zinc-400 mb-4">
            شاهد مبدعين صاعدين  
            بدون تفاعل أو تصويت.
          </p>
          <button
            onClick={() => navigate("/ranking/explore")}
            className="px-5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition"
          >
            استكشف
          </button>
        </div>

      </div>

      {/* Info Footer */}
      <div className="max-w-5xl mx-auto border-t border-zinc-800 pt-6">
        <p className="text-sm text-zinc-500">
          ⚠️ هذا ترتيب يعتمد على تحليل الذكاء الاصطناعي فقط في هذه المرحلة.  
          لا يوجد تصويت بشري أو مكافآت.
        </p>
      </div>

    </div>
  );
};

export default RankingHome;
