import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

const API_BASE = "http://127.0.0.1:8000";

const DEMO_IMAGES = {
  product: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf3",
    "https://images.unsplash.com/photo-1585386959984-a41552231693",
    "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    "https://images.unsplash.com/photo-1560343090-f0409e92791a",
  ],
  food: [
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    "https://images.unsplash.com/photo-1553621042-f6e147245754",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601",
  ],
  scenery: [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  ],
  attire: [
    "https://images.unsplash.com/photo-1520975916090-3105956dac38",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b",
  ],
};

export default function RankingCompare() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const context = params.get("context") || "product";

  const previewUrl = sessionStorage.getItem("ranking_preview");
  const [percentile, setPercentile] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get percentile from backend for consistent placement
  useEffect(() => {
    fetch(`${API_BASE}/api/analysis/image`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        post_id: postId,
        context,
        intent: "attention",
      }),
    })
      .then((r) => r.json())
      .then((data) => setPercentile(data.percentile))
      .catch(() => setPercentile(25));
  }, [postId, context]);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      const patterns = (DEMO_IMAGES[context] || []).map((url, i) => ({
        id: `community-${i}`,
        img: `${url}?w=400&h=300&fit=crop`,
        type: "community",
      }));

      let finalItems = [...patterns];

      if (
        previewUrl &&
        previewUrl !== "null" &&
        previewUrl !== "undefined" &&
        percentile !== null
      ) {
        // Higher rank => earlier insertion
        const normalized = (35 - percentile) / (35 - 10);
        const index = Math.max(
          0,
          Math.min(finalItems.length, Math.round(normalized * finalItems.length))
        );

        finalItems.splice(index, 0, {
          id: "user-image",
          img: previewUrl,
          type: "user",
        });
      }

      setItems(finalItems);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [context, previewUrl, percentile]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-zinc-400">⏳ جارٍ بناء المقارنة...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">

        <button
          onClick={() => navigate(`/ranking/result/${postId}?context=${context}`)}
          className="text-zinc-400 hover:text-white mb-6"
        >
          ← الرجوع للنتيجة
        </button>

        <h1 className="text-3xl font-bold mb-2">👀 موقع صورتك بين أنماط المجتمع</h1>
        <p className="text-zinc-400 mb-8">
          تم إدراج صورتك في موضع يعكس أداءها الحالي (أعلى {percentile}%).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {items.map((it) => (
            <div
              key={it.id}
              className={`relative rounded-xl overflow-hidden border ${
                it.type === "user" ? "border-purple-500 shadow-lg" : "border-zinc-800"
              }`}
            >
              {it.type === "user" && (
                <div className="absolute top-2 right-2 bg-purple-600 text-xs px-2 py-1 rounded-full z-10">
                  صورتك
                </div>
              )}
              <img src={it.img} alt="item" className="w-full h-48 object-cover" />
            </div>
          ))}
        </div>

        <div className="mt-8 text-sm text-zinc-500">
          ترتيب موضوعي مبني على معايير موحّدة. الصور الأخرى تمثل أنماطًا شائعة ضمن هذا السياق.
        </div>

      </div>
    </div>
  );
}
