// ============================================================================
// 💚 Core4.AI – BoundaryStore (Versioned Boundaries)
// ----------------------------------------------------------------------------
// Supports boundary versioning (forking) instead of hard permanent locks
// ============================================================================

const STORAGE_KEY = "core4ai_boundary_history";

function loadBoundaries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveBoundaries(boundaries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(boundaries));
}

/**
 * Record a new boundary version
 */
export function recordBoundary({
  tribeId,
  baseKey,
  version,
  status = "ACTIVE", // ACTIVE | DEPRECATED
  reason,
}) {
  const boundaries = loadBoundaries();

  boundaries.push({
    id: Date.now(),
    tribeId,
    baseKey,
    version,
    status,
    reason,
    timestamp: new Date().toISOString(),
  });

  saveBoundaries(boundaries);
}

/**
 * Get latest ACTIVE boundary version for a baseKey
 */
export function getActiveBoundary(tribeId, baseKey) {
  const boundaries = loadBoundaries()
    .filter(
      (b) =>
        b.tribeId === tribeId &&
        b.baseKey === baseKey &&
        b.status === "ACTIVE"
    )
    .sort((a, b) => b.version - a.version);

  return boundaries[0] || null;
}

/**
 * Deprecate previous boundary versions
 */
export function deprecateBoundaries(tribeId, baseKey) {
  const boundaries = loadBoundaries();

  const updated = boundaries.map((b) =>
    b.tribeId === tribeId && b.baseKey === baseKey
      ? { ...b, status: "DEPRECATED" }
      : b
  );

  saveBoundaries(updated);
}

/**
 * Get full history (for explainability)
 */
export function getBoundaryHistory(tribeId, baseKey) {
  return loadBoundaries()
    .filter((b) => b.tribeId === tribeId && b.baseKey === baseKey)
    .sort((a, b) => a.version - b.version);
}
