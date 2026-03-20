import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

/**
 * Phase 1 – Share Card (Read-only)
 * --------------------------------
 * - Pride, not pressure
 * - No XP, no Tribe
 * - AI-only badge
 */

export default function ShareCard() {
  const navigate = useNavigate();
  const { postId } = useParams();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Mock share data (Sprint 0)
    const t = setTimeout(() => {
      const percentile = Math.floor(8 + Math.random() * 25); // 8% – 33%
      const context = ["منتج", "طعام", "مشهد", "زي"][
        Math.floor(Math.random() * 4)
      ];

      setData({
        percentile,
        context,
      });
      setLoading(false);
    }, 500);

    return () => clearTimeout(t);
  }, [postId]);

  const shareUrl = useMemo(
    () => `${window.location.origin}/ranking/share/${postId}`,
    [postId]
  );

  const onCopy = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-zinc-400 animate-pulse">
          ⏳ تجهيز بطاقة المشاركة...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => navigate(`/ranking/result/${postId}`)}
          className="text-zinc-400 hover:text-white mb-6"
        >
          ← الرجوع للنتيجة
        </button>

        {/* Share Card */}
        <div className="rounded-2xl border border-zinc-700 bg-zinc-900 p-8 mb-6 text-center">
          <div className="text-sm text-zinc-400 mb-2">
            🔥 AI Impact Ranking
          </div>

          <div className="text-4xl font-extrabold text-purple-400 mb-2">
            أعلى {data.percentile}%
          </div>

          <div className="text-sm text-zinc-300 mb-4">
            في سياق <span className="font-semibold">{data.context}</span>
          </div>

          <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4 mb-4">
            <div className="text-sm text-zinc-400">
              هذا التقييم تم باستخدام الذكاء الاصطناعي فقط، ويقيس التأثير
              البصري مقارنة بمحتوى مشابه.
            </div>
          </div>

          <div className="text-xs text-zinc-500">
            AI-only • Early Phase • No human voting
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <button
            onClick={onCopy}
            className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold"
          >
            {copied ? "✅ تم النسخ" : "📋 انسخ الرابط"}
          </button>

          <button
            onClick={() => navigate("/ranking")}
            className="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700"
          >
            العودة للترتيب
          </button>
        </div>

        {/* Note */}
        <div className="mt-6 text-xs text-zinc-500">
          ⚠️ الرابط للعرض فقط ولا يسمح بالتفاعل في هذه المرحلة.
        </div>

      </div>
    </div>
  );
}
