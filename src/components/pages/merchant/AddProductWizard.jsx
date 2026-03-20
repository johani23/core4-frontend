// ============================================================================
// 💚 Core4.AI – AddProductWizard.jsx
// Product Launch Wizard (Demand-aware, Decision-first)
// RTL • Safe • No auto-MIT • No auto-redirect
// ============================================================================

import React, { useState } from "react";
import { motion } from "framer-motion";
import BackToMerchant from "@/components/common/BackToMerchant";
import { apiFetch } from "@/lib/api";

// ---------------------------------------------------------------------------
// Steps
// ---------------------------------------------------------------------------
const STEPS = [
  { id: 1, title: "تعريف المنتج" },
  { id: 2, title: "إشارات الطلب" },
  { id: 3, title: "تحليل السوق (MIT)" },
  { id: 4, title: "مراجعة & جاهزية الإطلاق" },
];

export default function AddProductWizard() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [product, setProduct] = useState({
    name: "",
    price: "",
    competitor_price: "",
    description: "",
    category: "",
  });

  const [productId, setProductId] = useState(null);
  const [demandState, setDemandState] = useState(null); // early | emerging | validated
  const [mitReady, setMitReady] = useState(false);
  const [mitData, setMitData] = useState(null);

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------
  function next() {
    if (step < STEPS.length) setStep(step + 1);
  }
  function back() {
    if (step > 1) setStep(step - 1);
  }

  // ---------------------------------------------------------------------------
  // Step 1: Save product (NO auto-MIT)
  // ---------------------------------------------------------------------------
  async function saveProduct() {
    if (!product.name || !product.price || !product.category) {
      alert("⚠️ الاسم، الفئة، والسعر مطلوبة");
      return;
    }

    try {
      setLoading(true);
      const form = new FormData();
      form.append("name", product.name.trim());
      form.append("price", Number(product.price));
      form.append(
        "competitor_price",
        Number(product.competitor_price || product.price)
      );
      form.append("description", product.description || "");
      form.append("category", product.category);

      const created = await apiFetch("/api/merchant/products/", {
        method: "POST",
        body: form,
      });

      setProductId(created.id);
      next();
    } catch (e) {
      console.error(e);
      alert("❌ فشل حفظ المنتج");
    } finally {
      setLoading(false);
    }
  }

  // ---------------------------------------------------------------------------
  // Step 3: Optional MIT
  // ---------------------------------------------------------------------------
  async function runMIT() {
    try {
      setLoading(true);
      await apiFetch(`/api/merchant/products/${productId}/mit`, { method: "POST" });
      const mit = await apiFetch(`/api/merchant/products/${productId}/mit`);
      setMitData(mit);
      setMitReady(true);
    } catch (e) {
      console.error(e);
      alert("❌ فشل تحليل السوق");
    } finally {
      setLoading(false);
    }
  }

  // ---------------------------------------------------------------------------
  // UI
  // ---------------------------------------------------------------------------
  return (
    <div className="max-w-4xl mx-auto mt-8 p-6" dir="rtl">
      <BackToMerchant />

      {/* Progress */}
      <div className="flex items-center justify-between mb-8">
        {STEPS.map((s) => (
          <div key={s.id} className="flex-1 text-center">
            <div
              className={`mx-auto mb-2 h-2 rounded ${
                step >= s.id ? "bg-green-600" : "bg-gray-200"
              }`}
            />
            <span
              className={`text-sm ${
                step === s.id ? "font-bold" : "text-gray-500"
              }`}
            >
              {s.title}
            </span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border rounded-xl p-6 shadow"
      >
        {/* ------------------------------------------------------- */}
        {/* STEP 1: Product Info */}
        {/* ------------------------------------------------------- */}
        {step === 1 && (
          <>
            <h2 className="text-xl font-bold mb-4">تعريف المنتج</h2>

            <input
              className="border p-3 w-full mb-3"
              placeholder="اسم المنتج"
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
            />

            <select
              className="border p-3 w-full mb-3"
              value={product.category}
              onChange={(e) =>
                setProduct({ ...product, category: e.target.value })
              }
            >
              <option value="">اختر الفئة</option>
              <option value="home">أجهزة منزلية</option>
              <option value="fashion">ملابس / أزياء</option>
              <option value="electronics">إلكترونيات</option>
            </select>

            <input
              type="number"
              className="border p-3 w-full mb-3"
              placeholder="السعر الحالي"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, price: e.target.value })
              }
            />

            <input
              type="number"
              className="border p-3 w-full mb-3"
              placeholder="سعر المنافس (اختياري)"
              value={product.competitor_price}
              onChange={(e) =>
                setProduct({ ...product, competitor_price: e.target.value })
              }
            />

            <textarea
              className="border p-3 w-full mb-4"
              placeholder="وصف مختصر للمنتج"
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
            />

            <button
              onClick={saveProduct}
              disabled={loading}
              className="btn-green"
            >
              {loading ? "جاري الحفظ..." : "حفظ والمتابعة"}
            </button>
          </>
        )}

        {/* ------------------------------------------------------- */}
        {/* STEP 2: Demand Signal */}
        {/* ------------------------------------------------------- */}
        {step === 2 && (
          <>
            <h2 className="text-xl font-bold mb-4">إشارات الطلب</h2>

            <p className="text-gray-600 mb-4">
              اختر حالة الطلب الحالية للمنتج. لا أرقام — فقط تقدير نضج.
            </p>

            {[
              { id: "early", label: "🔴 مبكر — لا توجد إشارات واضحة بعد" },
              { id: "emerging", label: "🟡 ناشئ — يوجد اهتمام أولي" },
              { id: "validated", label: "🟢 متحقق — يوجد طلب واضح" },
            ].map((d) => (
              <button
                key={d.id}
                className={`block w-full text-right border rounded p-4 mb-3 ${
                  demandState === d.id
                    ? "border-green-600 bg-green-50"
                    : ""
                }`}
                onClick={() => setDemandState(d.id)}
              >
                {d.label}
              </button>
            ))}

            <div className="flex justify-between mt-4">
              <button className="btn-outline" onClick={back}>
                رجوع
              </button>
              <button
                className="btn-green"
                onClick={next}
                disabled={!demandState}
              >
                متابعة
              </button>
            </div>
          </>
        )}

        {/* ------------------------------------------------------- */}
        {/* STEP 3: MIT (Optional) */}
        {/* ------------------------------------------------------- */}
        {step === 3 && (
          <>
            <h2 className="text-xl font-bold mb-4">تحليل السوق (MIT)</h2>

            <p className="text-gray-600 mb-4">
              تحليل اختياري لمقارنة السعر بنطاق السوق. لا يتم فرض أي سعر.
            </p>

            {!mitReady ? (
              <button onClick={runMIT} className="btn-blue" disabled={loading}>
                {loading ? "جاري التحليل..." : "تشغيل تحليل السوق"}
              </button>
            ) : (
              <div className="bg-gray-50 border rounded p-4 mb-4">
                <p>السعر الذكي: <b>{mitData.smart_price}</b></p>
                <p>نطاق السوق: {mitData.market_floor} – {mitData.market_ceiling}</p>
              </div>
            )}

            <div className="flex justify-between mt-4">
              <button className="btn-outline" onClick={back}>
                رجوع
              </button>
              <button className="btn-green" onClick={next}>
                متابعة
              </button>
            </div>
          </>
        )}

        {/* ------------------------------------------------------- */}
        {/* STEP 4: Review & Launch */}
        {/* ------------------------------------------------------- */}
        {step === 4 && (
          <>
            <h2 className="text-xl font-bold mb-4">مراجعة وجاهزية الإطلاق</h2>

            <ul className="text-sm mb-4">
              <li>📦 المنتج: {product.name}</li>
              <li>🏷️ الفئة: {product.category}</li>
              <li>💰 السعر: {product.price}</li>
              <li>📈 حالة الطلب: {demandState}</li>
              <li>📊 MIT: {mitReady ? "محسوب" : "غير محسوب"}</li>
            </ul>

            <p className="text-gray-600 mb-4">
              يمكنك الآن الانتقال لإطلاق حملة تسويقية أو إدارة المنتج لاحقًا.
            </p>

            <div className="flex justify-between">
              <button className="btn-outline" onClick={back}>
                رجوع
              </button>
              <button
                className="btn-green"
                onClick={() =>
                  (window.location.href = `/merchant/campaign-builder?product=${productId}`)
                }
              >
                الانتقال لإطلاق حملة
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
