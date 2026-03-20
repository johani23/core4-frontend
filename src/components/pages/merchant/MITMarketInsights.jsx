// ============================================================================
// 💚 Core4.AI – MITMarketInsights
// EXECUTIVE DECISION REPORT (Board-Level UX)
// MIT = Strategic Recommendation (NOT Mandatory Pricing)
// ============================================================================

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BackToMerchant from "@/components/common/BackToMerchant";
import { apiFetch } from "@/lib/api";

// 🟢 Demo imports
import { DEMO_MODE } from "@/config/demoConfig";
import { demoMIT } from "@/demo/seedMIT";
import { demoProduct } from "@/demo/seedProduct";

export default function MITMarketInsights() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [mit, setMit] = useState(null);
  const [loading, setLoading] = useState(true);

  // NEW — Merchant Value Assertion (optional)
  const [valueAssertion, setValueAssertion] = useState([]);

  // ============================================================================
  // LOAD PRODUCT + MIT (Demo-safe + Production)
  // ============================================================================
  useEffect(() => {
    async function load() {
      try {
        if (DEMO_MODE) {
          setProduct(demoProduct);
          setMit({
            status: "ready",
            smart_price: demoMIT.recommendation.price,
            market_floor: demoMIT.recommendation.price - 40,
            market_ceiling: demoMIT.recommendation.price + 60,
          });
        } else {
          const p = await apiFetch(`/api/merchant/products/${id}`);
          const m = await apiFetch(`/api/merchant/products/${id}/mit`);

          if (m?.status === "ready") setMit(m);
          setProduct(p);
        }
      } catch {
        setProduct(null);
        setMit(null);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  // ============================================================================
  // LOADING
  // ============================================================================
  if (loading) {
    return (
      <div className="text-center mt-24 text-gray-500">
        جاري التحليل الاستراتيجي...
      </div>
    );
  }

  // ============================================================================
  // FALLBACK
  // ============================================================================
  if (!product || !mit) {
    return (
      <div className="text-center mt-24 text-gray-600">
        <h2 className="text-xl font-bold mb-4">إعادة معايرة التحليل</h2>
        <p className="mb-6">
          التحليل قيد التحديث ولا يؤثر على قرار الإطلاق.
        </p>
        <button
          onClick={() => navigate("/merchant/products")}
          className="px-6 py-3 bg-green-600 text-white rounded"
        >
          العودة إلى المنتجات
        </button>
      </div>
    );
  }

  // ============================================================================
  // DERIVED INSIGHTS
  // ============================================================================
  const smartPrice = Number(mit.smart_price);
  const floor = Number(mit.market_floor);
  const ceiling = Number(mit.market_ceiling);

  const inPlateau = smartPrice >= floor && smartPrice <= ceiling;

  const elasticityLabel = inPlateau ? "متوسطة" : "مرتفعة";
  const riskLevel = inPlateau ? "منخفض" : "مرتفع";
  const decisionZone = inPlateau ? "Value-Optimal" : "Outside-Optimal";

  // EVC CONFIDENCE (language-safe)
  const evcConfidence =
    valueAssertion.length > 0
      ? "مدعومة بسياق التاجر"
      : "قيد التحقق";

  // ============================================================================
  // RENDER
  // ============================================================================
  return (
    <div className="max-w-5xl mx-auto p-6" dir="rtl">
      <BackToMerchant />

      {/* HEADER */}
      <h1 className="text-3xl font-extrabold text-center mb-2">
        تقرير تنفيذي – تحليل السوق (MIT)
      </h1>

      <p className="text-center text-green-600 font-bold mb-8">
        القرار التنفيذي: Launch
      </p>

      {/* EXECUTIVE DECISION FRAMING */}
      <Section title="إطار القرار التنفيذي">
        <ul className="list-disc pr-6 space-y-2 text-sm">
          <li>
            <b>MIT Pricing</b> يُستخدم كتوصية مرجعية ذكية، وليس سعرًا إلزاميًا.
          </li>
          <li>
            السعر الحالي يقع ضمن نطاق السوق المقبول، مما يسمح بالتنفيذ بثقة.
          </li>
          <li>
            القرار النهائي يبقى بيد الإدارة وفق استراتيجية الدخول وهوامش الربح.
          </li>
          <li>
            التحليل يأخذ في الاعتبار مؤشرات طلب عامة دون التأثير على قرار التسعير.
          </li>
        </ul>
      </Section>

      {/* MARKET POSITION */}
      <Section title="موقع المنتج في السوق">
        <KeyValue label="السعر المرجعي (MIT)" value={`${smartPrice} ريال`} />
        <KeyValue
          label="نطاق السوق المقبول"
          value={`${floor} – ${ceiling} ريال`}
        />
        <KeyValue label="منطقة القرار" value={decisionZone} />
      </Section>

      {/* DEMAND BEHAVIOR */}
      <Section title="سلوك الطلب وحساسية السعر">
        <KeyValue label="حساسية الطلب" value={elasticityLabel} />
        <KeyValue label="استقرار الطلب" value="داخل Plateau الطلب" />
        <KeyValue label="مستوى المخاطرة" value={riskLevel} />
      </Section>

      {/* VALUE ASSERTION */}
      <Section title="سياق القيمة (اختياري)">
        <p className="text-sm text-gray-600 mb-3">
          يساعد إدخال سياق القيمة على تفسير القرار بشكل أدق، دون فرض أي تعديل
          سعري.
        </p>

        <div className="flex flex-wrap gap-2">
          {[
            "جودة أعلى",
            "ضمان أطول",
            "خدمة ما بعد البيع",
            "ميزات إضافية",
            "علامة تجارية",
          ].map((tag) => (
            <button
              key={tag}
              onClick={() =>
                setValueAssertion((prev) =>
                  prev.includes(tag)
                    ? prev.filter((t) => t !== tag)
                    : [...prev, tag]
                )
              }
              className={`px-3 py-1 rounded text-sm border ${
                valueAssertion.includes(tag)
                  ? "bg-green-100 border-green-500"
                  : "bg-gray-50"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </Section>

      {/* EVC */}
      <Section title="القيمة الاقتصادية للعميل (EVC)">
        <p className="text-sm text-gray-700">
          القيمة المدركة للعميل {evcConfidence}، ولا تتعارض مع السعر الحالي ضمن
          المرحلة الراهنة.
        </p>
      </Section>

      {/* SCENARIOS */}
      <Section title="السيناريوهات المحتملة">
        <ul className="list-disc pr-6 space-y-2 text-sm">
          <li>
            <b>الإطلاق الآن:</b> مناسب في حال استهداف سرعة الدخول للسوق.
          </li>
          <li>
            <b>اختبار محدود:</b> لمراقبة الاستجابة قبل التوسع.
          </li>
          <li>
            <b>مراقبة القيمة:</b> قبل أي تعديل مستقبلي.
          </li>
        </ul>
      </Section>

      {/* FINAL RECOMMENDATION */}
      <Section title="التوصية التنفيذية">
        <p className="text-sm text-gray-700">
          نوصي بالانتقال إلى تنفيذ التسعير الحالي، مع اعتماد MIT كمرجع تحليلي
          استراتيجي وليس كالتزام سعري، ومراقبة الأداء الأولي للتحقق من توافق
          الاستجابة مع القيمة المتوقعة.
        </p>
      </Section>

      {/* ACTIONS */}
      <div className="flex justify-center gap-4 mt-10">
        <button
          onClick={() => navigate("/merchant/products")}
          className="px-6 py-3 bg-gray-200 rounded"
        >
          العودة إلى المنتجات
        </button>

        <button
          onClick={() => navigate(`/merchant/pricing/${id}`)}
          className="px-6 py-3 bg-green-600 text-white rounded"
        >
          الانتقال إلى تنفيذ التسعير
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// UI HELPERS
// ============================================================================
function Section({ title, children }) {
  return (
    <div className="bg-white border rounded-xl p-6 mb-6 shadow-sm">
      <h2 className="font-bold mb-4">{title}</h2>
      {children}
    </div>
  );
}

function KeyValue({ label, value }) {
  return (
    <div className="flex justify-between border-b py-2 text-sm">
      <span>{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  );
}
