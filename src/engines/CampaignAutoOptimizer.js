// ============================================================================
// 💚 Core4.AI – Campaign Auto Optimization Engine (MIT + Tribe Intelligence)
// ----------------------------------------------------------------------------
// Suggests:
// - Best influencer for next round
// - Best target cluster
// - Recommended price adjustment
// - Content strategy update
// - ROI expectation
//
// Signal-Aware:
// - Respects Governance decisions via BoundaryStore (Versioned Boundaries)
// ============================================================================

import { getActiveBoundary } from "@/engines/BoundaryStore";

export function autoOptimizeCampaign({ 
  product, 
  clusters, 
  ambassadors, 
  previousRevenue, 
  conversionEvents 
}) {
  if (!product || !clusters) return null;

  // 🧠 GOVERNANCE ENFORCEMENT (Versioned)
  const activeBoundary = getActiveBoundary(
    product?.tribeId || "UNKNOWN_TRIBE",
    "OPTIMIZATION_PATH"
  );

  // If latest boundary forbids this path, stop optimization
  if (
    activeBoundary &&
    activeBoundary.reason &&
    activeBoundary.reason.toLowerCase().includes("regret")
  ) {
    console.warn(
      "[AUTO OPTIMIZER] Optimization blocked by governance boundary:",
      activeBoundary
    );
    return null;
  }

  // --------------------------------------------------------------------------
  // NORMAL OPTIMIZATION LOGIC (unchanged)
  // --------------------------------------------------------------------------

  const topCluster = clusters[0];
  const bestAmbassador = ambassadors?.[0];

  const priceAdjustment =
    previousRevenue > 8000 ? "Keep price" :
    previousRevenue > 4000 ? "Increase slightly" :
    "Offer discount";

  const nextContent =
    conversionEvents > 4
      ? "Short direct CTAs + Offer mention"
      : "Benefit-driven lifestyle content";

  const roiEstimate =
    (topCluster?.expectedRevenue || 0) +
    (conversionEvents || 0) * (product?.price || 100);

  return {
    nextAmbassador: bestAmbassador?.name,
    targetCluster: topCluster?.label,
    priceAdjustment,
    nextContent,
    expectedROI: Math.round(roiEstimate),
  };
}
