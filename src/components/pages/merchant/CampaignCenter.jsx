// ============================================================================
// 💚 Core4.AI – CampaignCenter (FINAL v3 – REAL DATA INTEGRATED)
// Demand-aware • Control Room Ready • Production Safe
// ============================================================================

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BackToMerchant from "@/components/common/BackToMerchant";

export default function CampaignCenter() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ========================================================================
  // Load + Enrich Campaigns
  // ========================================================================
  useEffect(() => {
    async function loadCampaigns() {
      try {
        const res = await fetch("/api/campaign/");
        if (!res.ok) throw new Error("Failed to load campaigns");

        const base = await res.json();

        // 🔥 Enrich with momentum (demand layer)
        const enriched = await Promise.all(
          base.map(async (c) => {
            try {
              const mRes = await fetch(`/api/campaign/${c.id}/momentum`);
              const mData = await mRes.json();

              return {
                ...c,
                buyers:
                  mData?.momentum?.buyers_last_day ??
                  mData?.momentum?.buyers_last_hour ??
                  0,
                momentum_level:
                  mData?.momentum?.momentum_level || "unknown",

                // TEMP until backend supports unlock
                next_unlock: 200,
              };
            } catch (e) {
              console.warn("⚠️ Momentum fetch failed for", c.id);

              return {
                ...c,
                buyers: 0,
                momentum_level: "unknown",
                next_unlock: 200,
              };
            }
          })
        );

        setCampaigns(enriched);
      } catch (e) {
        console.error("❌ Campaign load failed:", e);
      } finally {
        setLoading(false);
      }
    }

    loadCampaigns();
  }, []);

  // ========================================================================
  // Safe Status Handling
  // ========================================================================
  const isActive = (status) =>
    status === "نشطة" || status === "active" || status === "running";

  const active = campaigns.filter((c) => isActive(c.status));
  const completed = campaigns.filter((c) => !isActive(c.status));

  // ========================================================================
  // Loading
  // ========================================================================
  if (loading) {
    return (
      <div className="text-center mt-24 text-gray-500">
        ⏳ جاري تحميل الحملات...
      </div>
    );
  }

  // ========================================================================
  // UI
  // ========================================================================
  return (
    <div className="max-w-6xl mx-auto" dir="rtl">
      <BackToMerchant />

      {/* HEADER */}
      <div className="flex justify-between items-center mt-6 mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">
          الحملات
        </h1>

        <button
          onClick={() => navigate("/merchant/campaigns/new")}
          className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 transition"
        >
          ➕ إنشاء حملة
        </button>
      </div>

      <CampaignSection
        title="🔥 الحملات النشطة"
        campaigns={active}
        navigate={navigate}
      />

      <CampaignSection
        title="📦 الحملات المكتملة"
        campaigns={completed}
        navigate={navigate}
      />
    </div>
  );
}

// ============================================================================
// Campaign Section
// ============================================================================

function CampaignSection({ title, campaigns, navigate }) {
  return (
    <section className="mb-14">
      <h2 className="text-xl font-bold text-gray-900 mb-4">{title}</h2>

      {campaigns.length === 0 ? (
        <p className="text-gray-500 text-sm">لا توجد حملات</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {campaigns.map((c) => (
            <CampaignCard key={c.id} campaign={c} navigate={navigate} />
          ))}
        </div>
      )}
    </section>
  );
}

// ============================================================================
// Campaign Card
// ============================================================================

function CampaignCard({ campaign, navigate }) {
  const buyers = campaign.buyers || 0;
  const nextUnlock = campaign.next_unlock || 200;

  const percent = Math.min(
    100,
    Math.round((buyers / nextUnlock) * 100)
  );

  return (
    <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition">

      {/* Title */}
      <h3 className="font-bold text-lg text-gray-900">
        {campaign.title || `المنتج #${campaign.product_id}`}
      </h3>

      {/* Demand */}
      <div className="mt-3 text-sm text-gray-600">
        👥 {buyers} مهتم
      </div>

      {/* Momentum */}
      <div className="text-xs mt-1 text-gray-500">
        الزخم: {campaign.momentum_level}
      </div>

      {/* Progress */}
      <div className="mt-3">
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="text-xs text-gray-500 mt-1">
          {buyers} / {nextUnlock}
        </div>
      </div>

      {/* Price */}
      {campaign.current_price && (
        <p className="text-sm text-purple-700 font-bold mt-4">
          السعر الحالي: {campaign.current_price} ريال
        </p>
      )}

      {/* Footer */}
      <div className="flex justify-between items-center mt-5">

        <span
          className={`px-3 py-1 rounded-lg text-sm font-bold ${
            campaign.status === "نشطة" ||
            campaign.status === "active"
              ? "bg-green-100 text-green-700"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {campaign.status || "غير معروف"}
        </span>

        <button
          onClick={() => navigate(`/merchant/campaigns/${campaign.id}`)}
          className="text-emerald-600 font-bold hover:underline"
        >
          فتح التحكم →
        </button>

      </div>
    </div>
  );
}