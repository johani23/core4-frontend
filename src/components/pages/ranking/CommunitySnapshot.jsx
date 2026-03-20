import React from "react";
import { useNavigate } from "react-router-dom";

export default function CommunitySnapshot() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => navigate("/ranking")}
          className="text-zinc-400 hover:text-white mb-4"
        >
          ← الرجوع
        </button>

        <h1 className="text-3xl font-bold mb-4">
          كيف يميّز هذا المجتمع نفسه؟
        </h1>

        <p className="text-zinc-400 mb-6">
          وصف عام للأنماط البصرية الشائعة داخل المجتمع.
        </p>

        <ul className="space-y-4 text-base">
          <li>• تكوينات بسيطة مع نقطة تركيز واضحة</li>
          <li>• ألوان هادئة أو متناسقة</li>
          <li>• وضوح في الرسالة البصرية</li>
        </ul>

        <div className="mt-8 text-sm text-zinc-500">
          هذا وصف عام وليس معيارًا ملزمًا.
        </div>

      </div>
    </div>
  );
}
