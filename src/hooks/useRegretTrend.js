// ============================================================================
// 💚 Core4.AI – useRegretTrend
// ----------------------------------------------------------------------------
// Returns regret trend timeline for a tribe
// ============================================================================

import { useEffect, useState } from "react";
import { computeRegretTrend } from "@/engines/RegretTrendEngine";
import { signalBuffer } from "@/hooks/useTribeRiskLevel";

export function useRegretTrend(tribeId) {
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    if (!tribeId) return;

    const tribeSignals = signalBuffer.filter(
      (s) => s.tribeId === tribeId
    );

    const timeline = computeRegretTrend(tribeSignals);
    setTrend(timeline);
  }, [tribeId, signalBuffer.length]);

  return trend;
}
