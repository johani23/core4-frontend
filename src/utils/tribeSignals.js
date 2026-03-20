// ============================================================================
// 💚 Core4.AI – Tribe Signals (Frontend → Backend)
// ----------------------------------------------------------------------------
// Emits signals locally AND persists them to backend (/api/signals)
// ============================================================================

const API_URL = "http://localhost:8000/api/signals";

export function emitTribeSignal({
  tribeId,
  signalType,
  severity = 1,
  source,
  contextId = null,
  meta = {},
}) {
  const signal = {
    tribe_id: tribeId,
    signal_type: signalType,
    severity,
    source,
    context_id: contextId,
    meta,
  };

  // 1️⃣ Send to backend (non-blocking)
  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(signal),
  }).catch((err) => {
    console.error("Failed to persist signal:", err);
  });

  // 2️⃣ Keep local logging (optional, useful for debug)
  console.log("[TRIBE SIGNAL]", signal);
}
