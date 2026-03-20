import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function RankingSession() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [images, setImages] = useState([]);

  useEffect(() => {
    const rawSession = JSON.parse(
      localStorage.getItem(`ranking_session_${sessionId}`)
    );

    if (!rawSession?.images) return;

    // --------------------------------------------------
    // 1️⃣ Deduplicate by image id (hash)
    // --------------------------------------------------
    const map = {};

    rawSession.images.forEach((img) => {
      if (!map[img.id]) {
        map[img.id] = {
          ...img,
          uploads: 1,
        };
      } else {
        map[img.id].uploads += 1;
      }
    });

    // --------------------------------------------------
    // 2️⃣ Convert to array & sort (best first)
    // --------------------------------------------------
    const uniqueImages = Object.values(map).sort(
      (a, b) => a.result.percentile - b.result.percentile
    );

    setImages(uniqueImages);
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 max-w-6xl mx-auto">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          📊 ترتيب صورك حسب التأثير
        </h1>

        <button
          onClick={() => navigate("/ranking/upload")}
          className="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700"
        >
          ➕ ارفع صورة جديدة
        </button>
      </div>

      {/* Empty State */}
      {images.length === 0 ? (
        <div className="text-zinc-400 text-center">
          لم يتم العثور على صور في هذه الجلسة.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div
              key={img.id}
              className={`border rounded-xl p-4 transition ${
                idx === 0
                  ? "border-purple-500 shadow-lg"
                  : "border-zinc-800"
              }`}
            >
              <img
                src={img.url}
                alt="user upload"
                className="rounded-lg mb-3 w-full object-cover"
              />

              {/* Rank */}
              <div className="text-purple-400 text-xl font-bold">
                #{idx + 1} — أعلى {img.result.percentile}%
              </div>

              {/* Context / Intent */}
              <div className="text-sm text-zinc-400 mt-1">
                سياق: {img.context} · نية: {img.intent}
              </div>

              {/* Explanation */}
              <p className="mt-2 text-sm text-zinc-300">
                {img.result.explanation}
              </p>

              {/* Upload Count */}
              {img.uploads > 1 && (
                <div className="mt-3 inline-block text-xs px-3 py-1 rounded-full bg-zinc-700 text-zinc-300">
                  🔁 رُفعت {img.uploads} مرات
                </div>
              )}

              {/* Best Badge */}
              {idx === 0 && (
                <div className="mt-3 inline-block text-xs px-3 py-1 rounded-full bg-purple-600/20 text-purple-300">
                  🏆 الأعلى أداءً
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
