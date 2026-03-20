// ============================================================================
// 💚 Core4.AI – RegretTrendPanel
// ----------------------------------------------------------------------------
// Visualizes regret trend as simple up/down indicators
// No charts, no noise
// ============================================================================

import React from "react";
import { useRegretTrend } from "@/hooks/useRegretTrend";

export default function RegretTrendPanel({ tribeId }) {
  const trend = useRegretTrend(tribeId);

  if (!trend.length) return null;

  const latest = trend[trend.length - 1];
  const previous = trend[trend.length - 2];

  const direction =
    previous && latest.score > previous.score
      ? "UP"
      : previous && latest.score < previous.score
      ? "DOWN"
      : "FLAT";

  return (
    <div className="bg-white/10 border border-white/20 rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-purple-300 mb-2">
        📉 اتجاه الندم
      </h3>

      {direction === "UP" && (
        <p className="text-red-400">
          ↑ الخطر في ازدياد — راجع القرارات الأخيرة
        </p>
      )}

      {direction === "DOWN" && (
        <p className="text-green-400">
          ↓ الخطر يتراجع — القرارات تحسّن الوضع
        </p>
      )}

      {direction === "FLAT" && (
        <p className="text-gray-400">
          → الوضع مستقر حاليًا
        </p>
      )}
    </div>
  );
}
