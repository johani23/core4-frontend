import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

/**
 * Sprint 1 – Explainability & Trust
 * Sprint 3 – Tribe Identity (Task 1: Soft Label)
 * ---------------------------------------------
 * - Context + Intent aware
 * - Social (tribe-first) language
 * - Reduced randomness (seeded by postId)
 * - Soft tribe identity (text only)
 * - AI-only (no XP, no tribe UI, no economy)
 */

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
  convert: "إقناع الآخرين",
  art: "تعبير فني",
};

/* ===============================
   Signal Labels
================================ */

const SIGNAL_LABELS = [
  { key: "attraction", label: "قوة الجذب" },
  { key: "clarity", label: "الوضوح البصري" },
  { key: "originality", label: "التفرد" },
  { key: "attention", label: "الاحتفاظ بالانتباه" },
];

/* ===============================
   Coach Logic (Social, not commercial)
================================ */

const COACH_BY_INTENT = {
  attention: {
    high: "صورتك قوية بصريًا وقد تلفت الانتباه سريعًا داخل المجتمع.",
    low: "الصورة جميلة، لكنها قد تحتاج عنصرًا بصريًا أقوى لتلفت الانتباه بسرعة."
  },
  explain: {
    high: "التكوين واضح ويساعد الآخرين على فهم فكرتك بسهولة.",
    low: "الفكرة موجودة، لكن الرسالة لا تظهر بوضوح من النظرة الأولى."
  },
  convert: {
    high: "الصورة مقنعة وتوصل رأيك بشكل مؤثر للآخرين.",
    low: "التأثير موجود، لكن سبب الإقناع قد لا يكون واضحًا بصريًا."
  },
  art: {
    high: "الصورة متوازنة فنيًا وتعبّر عن أسلوب واضح.",
    low: "الأسلوب موجود، لكن التعبير الفني قد يستفيد من وضوح أكبر."
  },
};

/* ===============================
   Tribe Label (Soft Identity)
================================ */

const getTribeLabel = (contextLabel, intentLabel) => {
  return `Creators · ${contextLabel} · ${intentLabel}`;
};

export default function RankingResult() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const location = useLocation();

  /* ===============================
     Read context + intent from URL
  ================================ */
  const params = new URLSearchParams(location.search);
  const context = params.get("context") || "product";
  const intent = params.get("intent") || "attention";

  const contextLabel = CONTEXT_LABELS[context] || context;
  const intentLabel = INTENT_LABELS[intent] || intent;

  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);

  /* ===============================
     Seeded mock (reduce randomness)
  ================================ */
  useEffect(() => {
    const seed = Number(postId) % 100;

    const percentile = 10 + (seed % 25); // stable 10–35
    const direction = percentile < 20 ? "UP" : "STEADY";

    const signals = {
      attraction: 55 + (seed % 20),
      clarity: 50 + (seed % 25),
      originality: 52 + (seed % 22),
      attention: 50 + (seed % 30),
    };

    setTimeout(() => {
      setResult({ percentile, direction, signals });
      setLoading(false);
    }, 600);
  }, [postId]);

  const directionLabel = useMemo(() => {
    if (!result) return "";
    return result.direction === "UP" ? "↗ صاعد" : "→ مستقر";
  }, [result]);

  /* ===============================
     Coach selection based on intent
  ================================ */
  const coachLine = useMemo(() => {
    if (!result) return "";

    const primarySignal =
      intent === "attention" ? result.signals.attraction :
      intent === "explain" ? result.signals.clarity :
      intent === "convert" ? result.signals.attraction :
      result.signals.originality;

    return primarySignal >= 70
      ? COACH_BY_INTENT[intent]?.high
      : COACH_BY_INTENT[intent]?.low;
  }, [result, intent]);

  /* ===============================
     Loading
  ================================ */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-zinc-400 animate-pulse">
          ⏳ جاري تحليل التأثير...
        </div>
      </div>
    );
  }

  /* ===============================
     Render
  ================================ */
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/ranking")}
            className="text-zinc-400 hover:text-white transition mb-3"
          >
            ← العودة
          </button>

          <h1 className="text-3xl font-bold mb-2">
            🔥 نتيجة التأثير
          </h1>

          {/* Lens Line */}
          <div className="text-sm text-zinc-400 mb-1">
            تم التقييم كـ:
            <span className="font-semibold"> {contextLabel}</span> ·
            <span className="font-semibold"> {intentLabel}</span>
          </div>

          {/* Tribe Label */}
          <div className="text-xs text-zinc-500 mb-3">
            ضمن نمط: {getTribeLabel(contextLabel, intentLabel)}
          </div>

          <p className="text-zinc-400">
            تحليل مبكّر بالاعتماد على الذكاء الاصطناعي فقط (Early Phase)
          </p>
        </div>

        {/* Rank Card */}
        <div className="rounded-2xl border border-zinc-700 bg-zinc-900 p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-sm text-zinc-400 mb-1">
                موقعك الحالي داخل المجتمع
              </div>
              <div className="text-4xl font-extrabold text-purple-400">
                أعلى {result.percentile}%
              </div>
              <div className="text-sm text-zinc-400 mt-1">
                {directionLabel}
              </div>
            </div>

            <div className="text-sm text-zinc-500 max-w-sm">
              هذا الترتيب تقديري ومؤقت، ويُقارن فقط مع محتوى مشابه لك
              من نفس النوع والسياق.
            </div>
          </div>
        </div>

        {/* Signals */}
        <div className="rounded-2xl border border-zinc-700 bg-zinc-900 p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">
            إشارات الذكاء الاصطناعي
          </h2>

          <div className="space-y-4">
            {SIGNAL_LABELS.map((s) => {
              const value = Math.round(result.signals[s.key]);
              return (
                <div key={s.key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{s.label}</span>
                    <span className="text-zinc-400">{value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-purple-500"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Coach */}
        <div className="rounded-2xl border border-zinc-700 bg-zinc-900 p-6 mb-8">
          <div className="text-sm text-zinc-400 mb-2">
            ملاحظة ذكية
          </div>
          <div className="text-base">
            💡 {coachLine}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-end">
          <button
            onClick={() => navigate(`/ranking/compare/${postId}`)}
            className="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700"
          >
            قارن
          </button>

          <button
            onClick={() => navigate(`/ranking/share/${postId}`)}
            className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold"
          >
            مشاركة
          </button>
        </div>

      </div>
    </div>
  );
}
