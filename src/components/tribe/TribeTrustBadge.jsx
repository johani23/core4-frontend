// ============================================================================
// 🛡 TribeTrustBadge — Buyer-facing trust signal (READ ONLY)
// ============================================================================

import React from "react";

export default function TribeTrustBadge({ tribe, state }) {
  if (state !== "trusted") return null;

  return (
    <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-sm">
      <span className="text-emerald-400">🛡</span>
      <span className="text-emerald-300 font-medium">
        Trusted by {tribe} Tribe
      </span>
    </div>
  );
}
