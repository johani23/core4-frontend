import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const API_BASE = "http://127.0.0.1:8000";

/* ===============================
   Display Labels
================================ */

const CONTEXT_LABELS = {
  product: "منتج",
  food: "طعام",
  scenery: "مشهد",
  attire: "زي",
};

const INTENT_LABELS = {
  attention: "لفت الانتباه",
  explain: "شرح فكرة",
  convert: "تشجيع على الشراء",
  art: "تعبير فني",
};

export default function RankingResult() {
  const { postId } = useParams();
  const { search } = useLocation();
  const navigate = useNavigate();

  /* ===============================
     Read query params
  ================================ */
  const params = new URLSearchParams(search);
  const context = params.get("context") || "product";
  const intent = params.get("intent") || "attention";

  const contextLabel = CONTEXT_LABELS[context] || context;
  const intentLabel = INTENT_LABELS[intent] || intent;

  /* ===============================
     Read stored session data
  ================================ */
  const previewUrl = localStorage.getItem(`ranking_image_${postId}`);
  const description = localStorage.getItem(`ranking_description_${postId}`);
  const sessionId = localStorage.getItem("ranking_session_id");

  /* ===============================
     State
  ================================ */
  const [result, setResult] = useState(null);
  const [error, setError] = useState(false);

  /* ===============================
     Fetch analysis from backend
  ================================ */
  useEffect(() => {
    fetch(`${API_BASE}/api/analysis/image`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        post_id: postId,
        context,
        intent,
      }),
    })
      .then((r) => r.json())
      .then(setResult)
      .catch(() => setError(true));
  }, [postId, context, intent]);

  /* ===============================
     Loading / Error
  ================================ */
  if (error) {
    return (
      <div className="min-h-screen bg-black text-red-400 flex items-center justify-center">
        فشل تحميل نتيجة التحليل
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        ⏳ جاري تحليل التأثير...
      </div>
    );
  }

  /* ===============================
     Render
  ================================ */
  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 max-w-4xl mx-auto">
      {/* Back */}
      <button
        onClick={() => navigate("/ranking")}
        className="text-zinc-400 hover:text-white mb-6"
      >
        ← العودة
      </button>

      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">🔥 نتيجة التأثير</h1>

      {/* Image Preview */}
      {previewUrl && (
        <div className="flex justify-center mb-8">
          <img
            src={previewUrl}
            alt="uploaded"
            className="rounded-xl max-h-80 border border-zinc-800"
          />
        </div>
      )}

      {/* Rank Card */}
      <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-6 mb-6">
        <div className="text-4xl font-bold text-purple-400 mb-2">
          أعلى {result.percentile}%
        </div>
        <div className="text-sm text-zinc-400">
          ضمن سياق {contextLabel} · نية {intentLabel}
        </div>
      </div>

      {/* User Description */}
      {description && (
        <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-6 mb-6">
          <div className="text-sm text-zinc-400 mb-2">
            ما الذي أراد المستخدم إيصاله؟
          </div>
          <div className="text-base">{description}</div>
        </div>
      )}

      {/* System Explanation */}
      <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-6 mb-6">
        <div className="text-sm text-zinc-400 mb-2">
          ماذا يلاحظ النظام في هذه الصورة؟
        </div>
        <div className="text-base leading-relaxed">
          {result.explanation}
        </div>
      </div>

      {/* Signals */}
      <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">
          إشارات الذكاء الاصطناعي
        </h2>

        <div className="space-y-4">
          {Object.entries(result.signals).map(([key, value]) => (
            <div key={key}>
              <div className="flex justify-between text-sm mb-1">
                <span>{key}</span>
                <span className="text-zinc-400">{value}%</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-500"
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compare Action */}
      {sessionId && (
        <div className="flex justify-end">
          <button
            className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700"
            onClick={() => {
              navigate(`/ranking/session/${sessionId}`);
            }}
          >
            👀 قارن صورك
          </button>
        </div>
      )}
    </div>
  );
}
