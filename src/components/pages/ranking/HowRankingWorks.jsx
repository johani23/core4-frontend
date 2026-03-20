import React from "react";
import { useNavigate } from "react-router-dom";

export default function HowRankingWorks() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => navigate(-1)}
          className="text-zinc-400 hover:text-white mb-6"
        >
          ← العودة
        </button>

        <h1 className="text-3xl font-bold mb-4">
          كيف يعمل الترتيب؟
        </h1>

        <p className="text-zinc-400 mb-8 leading-relaxed">
          هذا النظام يقدّم ترتيبًا بصريًا موضوعيًا للصور في مرحلة مبكرة.
          يتم تطبيق نفس المعايير على جميع الصور بدون تصويت،
          وبدون تدخل بشري، وبدون تفضيل لأي مستخدم.
        </p>

        {/* ماذا يفعل النظام */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            ماذا يفعل النظام؟
          </h2>
          <ul className="list-disc list-inside text-zinc-300 space-y-2">
            <li>يرتّب الصور بناءً على معايير تأثير بصري موحّدة</li>
            <li>يطبّق نفس القواعد على جميع الصور</li>
            <li>يقارن صورتك فقط مع صور من نفس السياق</li>
            <li>يعرض موقعًا نسبيًا (نسبة مئوية) داخل المجموعة</li>
          </ul>
        </div>

        {/* المعايير المستخدمة */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            ما هي المعايير المستخدمة؟
          </h2>
          <ul className="list-disc list-inside text-zinc-300 space-y-2">
            <li>
              <strong>قوة الجذب:</strong> مدى لفت الصورة للانتباه من النظرة الأولى
            </li>
            <li>
              <strong>الوضوح البصري:</strong> سهولة فهم ما تعرضه الصورة
            </li>
            <li>
              <strong>التفرد:</strong> اختلاف الصورة عن الأنماط المتكررة
            </li>
            <li>
              <strong>الاحتفاظ بالانتباه:</strong> قدرة الصورة على إبقاء النظر عليها
            </li>
            <li>
              <strong>التوازن البصري:</strong> انسجام العناصر داخل الصورة
            </li>
          </ul>
        </div>

        {/* ما الذي لا يفعله النظام */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            ما الذي لا يفعله النظام؟ (مهم)
          </h2>
          <ul className="list-disc list-inside text-zinc-300 space-y-2">
            <li>لا يتعرّف على الأشخاص أو الأشياء داخل الصورة</li>
            <li>لا يحكم على محتوى الصورة أو معناها</li>
            <li>لا يعتمد على الإعجابات أو الشعبية</li>
            <li>لا يدّعي أنه نموذج ذكاء اصطناعي نهائي للرؤية</li>
          </ul>
        </div>

        {/* لماذا هذا مهم */}
        <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-6">
          <h2 className="text-xl font-semibold mb-3">
            لماذا هذا مهم؟
          </h2>
          <p className="text-zinc-300 leading-relaxed">
            من خلال تطبيق معايير ثابتة على الجميع،
            يوفّر النظام نقطة مرجعية محايدة لتقييم التأثير البصري.
            سيتم إضافة فهم بصري أعمق للصور في مراحل لاحقة من التطوير.
          </p>
        </div>

      </div>
    </div>
  );
}
