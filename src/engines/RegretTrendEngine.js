// ============================================================================
// 💚 Core4.AI – RegretTrendEngine (MVP)
// ----------------------------------------------------------------------------
// Computes regret trend from tribe signals over time
// ============================================================================

import { getBoundariesByTribe } from "@/engines/BoundaryStore";

// Temporary in-memory signal access (shared with useTribeRiskLevel)
import { registerSignal } from "@/hooks/useTribeRiskLevel";

const SIGNAL_WEIGHTS = {
  SILENCE: +2,
  ACTIVITY: -1,
};

export function computeRegretTrend(signals = []) {
  let score = 0;
  const timeline = [];

  signals.forEach((s) => {
    if (SIGNAL_WEIGHTS[s.signalType]) {
      score += SIGNAL_WEIGHTS[s.signalType];
    }

    timeline.push({
      time: s.timestamp,
      score,
      type: s.signalType,
    });
  });

  return timeline;
}
