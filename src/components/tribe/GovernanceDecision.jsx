// ============================================================================
// 💚 Core4.AI – GovernanceDecision (FINAL – Versioned Boundaries)
// ----------------------------------------------------------------------------
// Appears ONLY at HIGH risk
// Allows Governors to Allow or Refuse a risky optimization path
// Refuse now:
// - Deprecates old boundary versions
// - Creates a new ACTIVE boundary (fork)
// - Persists institutional memory
// ============================================================================

import React from "react";
import { emitTribeSignal } from "@/utils/tribeSignals";
import {
  recordBoundary,
  deprecateBoundaries,
} from "@/engines/BoundaryStore";

export default function GovernanceDecision({ tribeId }) {
  function allow() {
    emitTribeSignal({
      tribeId,
      signalType: "GOVERNANCE_ALLOW",
      severity: 0,
      source: "GOVERNANCE",
    });

    alert("✔ تم السماح بالمسار الحالي");
  }

  function refuse() {
    const baseKey = "OPTIMIZATION_PATH";

    // 1️⃣ Deprecate all previous versions
    deprecateBoundaries(tribeId, baseKey);

    // 2️⃣ Create new ACTIVE boundary version (fork)
    recordBoundary({
      tribeId,
      baseKey,
      version: Date.now(), // MVP versioning
      status: "ACTIVE",
      reason:
        "Previous optimization path caused early regret or trust erosion signals",
    });

    // 3️⃣ Emit governance signal (audit + learning)
    emitTribeSignal({
      tribeId,
      signalType: "GOVERNANCE_REFUSE",
      severity: 3,
      source: "GOVERNANCE",
      meta: {
        baseKey,
      },
    });

    alert("❌ تم رفض المسار وإنشاء نسخة جديدة من القاعدة");
  }

  return (
    <div className="bg-red-600/10 border border-red-600/40 rounded-2xl p-6 space-y-4">
      <h3 className="text-xl font-bold text-red-300">
        ⚖️ قرار حوكمي مطلوب
      </h3>

      <p className="text-gray-300 text-sm">
        النظام رصد نمط نمو عالي الأداء لكنه قد يؤدي إلى ندم أو تآكل ثقة.
        <br />
        هل هذا المسار مقبول لقيم هذه القبيلة؟
      </p>

      <div className="flex gap-4">
        <button
          onClick={allow}
          className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 transition"
        >
          السماح
        </button>

        <button
          onClick={refuse}
          className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 transition"
        >
          الرفض
        </button>
      </div>
    </div>
  );
}
