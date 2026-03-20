import React, { useMemo, useState } from "react";

const API_BASE =
  import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

const CONVERT_THRESHOLD = 30;

// TEMP pilot identity (Tribe Leader / Initiator)
const INITIATOR_KEY = "tribe_leader_1";

export default function TestProduct() {
  const [file, setFile] = useState(null);
  const [desc, setDesc] = useState("");
  const [posting, setPosting] = useState(false);

  const [post, setPost] = useState(null);
  const [interestCount, setInterestCount] = useState(0);
  const [interestPosting, setInterestPosting] = useState(false);

  const [converting, setConverting] = useState(false);
  const [converted, setConverted] = useState(false);

  const canPost = useMemo(() => !!file && !posting, [file, posting]);

  // =====================================================
  // CREATE GHOST POST
  // =====================================================
  async function handleCreatePost() {
    if (!file) return;

    setPosting(true);
    try {
      const form = new FormData();
      form.append("image", file);
      form.append("description", desc || "");

      const res = await fetch(`${API_BASE}/api/posts`, {
        method: "POST",
        body: form,
      });

      if (!res.ok) {
        throw new Error(`Create post failed: ${res.status}`);
      }

      const data = await res.json();

      setPost(data);
      setInterestCount(data.interest_count ?? 0);
      setConverted(false);
    } catch (e) {
      console.error("Create post error:", e);
      alert("تعذر نشر المنتج الآن.");
    } finally {
      setPosting(false);
    }
  }

  // =====================================================
  // REGISTER INTEREST (FIXED)
  // =====================================================
  async function handleInterested() {
    if (!post) return;

    setInterestPosting(true);
    try {
      const res = await fetch(`${API_BASE}/api/demand-signal`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          post_id: 1, // 🔥 TEMP DEMO FIX (must match Product.id in DB)
          intent: "interested",
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error("Interest failed");

      setInterestCount(data.interest_count);
    } catch (e) {
      console.error("Interest error:", e);
      alert("تعذر تسجيل الاهتمام الآن.");
    } finally {
      setInterestPosting(false);
    }
  }

  // =====================================================
  // CONVERT TO MARKET INTENTION
  // =====================================================
  async function handleConvertToDemand() {
    if (!post || converting || converted) return;

    setConverting(true);
    try {
      const features =
        post.description?.trim()
          ? post.description.split(" ").slice(0, 4)
          : [];

      const res = await fetch(`${API_BASE}/api/market-intentions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          feature_text: post.description || "Tribe product interest",
          normalized_features: features,
          target_price: 0,
          max_price: 0,
          time_horizon: "soon",
          buyer_cluster: "tribe_test",
          initiator_key: INITIATOR_KEY,
        }),
      });

      if (!res.ok) throw new Error("Market intention failed");

      setConverted(true);
      window.location.href = "/merchant";
      alert("✅ تم تحويل الاهتمام إلى طلب سوق.");
    } catch (e) {
      console.error("Convert error:", e);
      alert("❌ لم يتم تحويل الاهتمام.");
    } finally {
      setConverting(false);
    }
  }

  // =====================================================
  // UI
  // =====================================================
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 20 }}>
      {!post ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h2>اختبر اهتمام الناس بمنتجك</h2>

          <input
            type="file"
            accept="image/png,image/jpeg"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />

          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="مثال: micro led smart TV"
          />

          <button onClick={handleCreatePost} disabled={!canPost}>
            {posting ? "جاري النشر..." : "نشر واختبار الاهتمام"}
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <img
            src={post.image_url}
            alt="product"
            style={{ width: "100%", maxHeight: 420, objectFit: "cover" }}
          />

          <button onClick={handleInterested} disabled={interestPosting}>
            {interestPosting ? "..." : "👍 مهتم"}
          </button>

          <div>عدد المهتمين: {interestCount}</div>

          {interestCount >= CONVERT_THRESHOLD && !converted && (
            <button onClick={handleConvertToDemand}>
              🔁 حوّل الاهتمام إلى طلب سوق
            </button>
          )}
        </div>
      )}
    </div>
  );
}