// ============================================================================
// 💚 Core4.AI – useTribeRiskLevel
// ----------------------------------------------------------------------------
// Aggregates raw tribe signals into a simple risk level
// No UI, no governance, pure signal intelligence
// ============================================================================

import { useEffect, useState } from "react";

/**
 * Temporary in-memory signal store (MVP)
 * Later will be replaced by backend / event stream
 */
const signalBuffer = [];

export function registerSignal(signal) {
  signalBuffer.push(signal);

  // Keep buffer small (last 50 signals only)
  if (signalBuffer.length > 50) {
    signalBuffer.shift();
  }
}

export function useTribeRiskLevel(tribeId) {
  const [riskLevel, setRiskLevel] = useState("LOW");

  useEffect(() => {
    if (!tribeId) return;

    // Filter signals for this tribe
    const tribeSignals = signalBuffer.filter(
      (s) => s.tribeId === tribeId
    );

    // Basic heuristic (MVP)
    const silenceCount = tribeSignals.filter(
      (s) => s.signalType === "SILENCE"
    ).length;

    const activityCount = tribeSignals.filter(
      (s) => s.signalType === "ACTIVITY"
    ).length;

    // Simple logic — will evolve later
    if (silenceCount >= 2 && activityCount === 0) {
      setRiskLevel("HIGH");
    } else if (silenceCount >= 1) {
      setRiskLevel("MEDIUM");
    } else {
      setRiskLevel("LOW");
    }
  }, [tribeId, signalBuffer.length]);

  return riskLevel;
}

export { signalBuffer };
