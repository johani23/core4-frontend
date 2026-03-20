// ============================================================================
// 💚 Core4.AI – BoundaryExplainability
// ----------------------------------------------------------------------------
// Shows institutional memory of refused optimization paths
// Read-only. No actions. Pure explainability.
// ============================================================================

import React from "react";
import { getBoundariesByTribe } from "@/engines/BoundaryStore";

export default function BoundaryExplainability({ tribeId }) {
  if (!tribeId) return null;

  const boundaries = getBoundariesByTribe(tribeId);

  if (!boundaries.length) return null;

  return (
    <div className="bg-white/10 border border-white/20 rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-orange-300 mb-4">
        📜 سجل القرارات الحوكمية
      </h3>

      <div className="space-y-3 text-sm">
        {boundaries
          .slice()
          .reverse()
          .map((b) => (
            <div
              key={b.id}
              className="bg-black/30 border border-white/10 rounded-xl p-4"
            >
              <div className="text-orange-200 font-semibold mb-1">
                ❌ مسار مرفوض
              </div>

              <div className="text-gray-300">
                السبب: <span className="text-white">{b.reason}</span>
              </div>

              <div className="text-gray-500 mt-1">
                التاريخ: {new Date(b.timestamp).toLocaleString()}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
