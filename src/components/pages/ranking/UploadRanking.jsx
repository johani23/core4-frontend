import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ===============================
   Contexts (Commercial / Action-oriented)
================================ */

const CONTEXTS = [
  { id: "product", label: "🛍️ منتج للبيع" },
  { id: "food", label: "🍽️ عرض مطعم / وجبة" },
  { id: "place", label: "📍 مكان للحجز" },
  { id: "experience", label: "🎟️ تجربة / فعالية" },
  { id: "service", label: "🧰 خدمة" },
];

/* ===============================
   Intents (Decision-oriented)
================================ */

const INTENTS = [
  { id: "attention", label: "👀 لفت الانتباه" },
  { id: "convert", label: "💰 دفع لاتخاذ قرار" },
  { id: "explain", label: "🧠 توضيح الفكرة" },
  { id: "trust", label: "🤝 بناء الثقة" },
];

export default function UploadRanking() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [context, setContext] = useState("");
  const [intent, setIntent] = useState("");
  const [description, setDescription] = useState("");

  const previewUrl = file ? URL.createObjectURL(file) : null;
  const canSubmit = Boolean(file && context && intent);

  // 🔐 Stable image hash (same image = same result)
  const generateImageHash = async (file) => {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
  };

  const onSubmit = async () => {
    const sessionId =
      localStorage.getItem("ranking_session_id") ||
      Date.now().toString();

    localStorage.setItem("ranking_session_id", sessionId);

    const imageId = await generateImageHash(file);

    localStorage.setItem(`ranking_image_${imageId}`, previewUrl);
    localStorage.setItem(`ranking_description_${imageId}`, description);

    navigate(`/ranking/result/${imageId}?context=${context}&intent=${intent}`);
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">➕ ارفع صورة</h1>

      {/* Global Help */}
      <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
        💡 فكّر في الصورة كرسالة قصيرة.  
        لو أرسلتها لصديق، ماذا تريد أن يفهم؟  
        وماذا تتمنى أن يفعله بعدها؟
      </p>

      {/* Upload */}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      {previewUrl && (
        <img
          src={previewUrl}
          alt="preview"
          className="mt-4 rounded-xl max-h-60 border border-zinc-800"
        />
      )}

      {/* Context */}
      <div className="mt-6">
        <div className="text-sm text-zinc-400 mb-2">اختر السياق</div>
        <div className="grid grid-cols-2 gap-3">
          {CONTEXTS.map((c) => (
            <button
              key={c.id}
              onClick={() => setContext(c.id)}
              className={`px-4 py-3 rounded-xl border transition ${
                context === c.id
                  ? "border-purple-500 bg-purple-900/30"
                  : "border-zinc-700 bg-zinc-900 hover:border-zinc-500"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Context Help */}
        {context && (
          <div className="mt-3 text-xs text-zinc-500 leading-relaxed">
            {context === "product" && (
              <>ما الذي يجعل هذا المنتج مغريًا؟  
              هل سيشتريه صديقك خلال ثوانٍ؟</>
            )}
            {context === "food" && (
              <>هل تشعر بالجوع عند رؤية الصورة؟  
              هل تقول: “نروح نجربه”؟</>
            )}
            {context === "place" && (
              <>لماذا يختار شخص هذا المكان؟  
              الهدوء؟ الموقع؟ الشعور؟</>
            )}
            {context === "experience" && (
              <>لماذا لا يجب تفويت هذه التجربة؟  
              هل تنقل الحماس؟</>
            )}
            {context === "service" && (
              <>ما المشكلة التي تحلّها هذه الخدمة؟  
              هل توحي بالثقة؟</>
            )}
          </div>
        )}
      </div>

      {/* Intent */}
      <div className="mt-6">
        <div className="text-sm text-zinc-400 mb-2">نية الصورة</div>
        <div className="grid grid-cols-2 gap-3">
          {INTENTS.map((i) => (
            <button
              key={i.id}
              onClick={() => setIntent(i.id)}
              className={`px-4 py-3 rounded-xl border transition ${
                intent === i.id
                  ? "border-purple-500 bg-purple-900/30"
                  : "border-zinc-700 bg-zinc-900 hover:border-zinc-500"
              }`}
            >
              {i.label}
            </button>
          ))}
        </div>

        {/* Intent Help */}
        {intent && (
          <div className="mt-3 text-xs text-zinc-500 leading-relaxed">
            {intent === "attention" && <>هل الصورة توقف التمرير؟</>}
            {intent === "convert" && <>هل تُقنع الشخص بالتصرف الآن؟</>}
            {intent === "explain" && <>هل الفكرة واضحة دون شرح؟</>}
            {intent === "trust" && <>هل تشعر بالمصداقية والاطمئنان؟</>}
          </div>
        )}
      </div>

      {/* Description */}
      <div className="mt-6">
        <label className="block text-sm text-zinc-400 mb-2">
          وصف الصورة (اختياري)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="مثال: إبراز المكان كخيار هادئ مناسب لعشاء رومانسي…"
          className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-sm"
          rows={3}
        />
        <p className="mt-2 text-xs text-zinc-500">
          جملة واحدة فقط. ما الشيء الأهم الذي تريد أن يلاحظه المشاهد؟
        </p>
      </div>

      {/* Submit */}
      <button
        disabled={!canSubmit}
        onClick={onSubmit}
        className={`mt-8 w-full px-6 py-4 rounded-xl font-semibold transition ${
          canSubmit
            ? "bg-purple-600 hover:bg-purple-700"
            : "bg-zinc-700 opacity-50 cursor-not-allowed"
        }`}
      >
        🔍 حلّل الصورة
      </button>
    </div>
  );
}
