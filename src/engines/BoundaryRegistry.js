// ============================================================================
// 💚 Core4.AI – BoundaryRegistry (MVP)
// ----------------------------------------------------------------------------
// Stores refused optimization paths
// Prevents AI from repeating forbidden patterns
// ============================================================================

const boundaryLocks = new Set();

/**
 * Register a forbidden optimization path
 */
export function registerBoundaryLock(key) {
  boundaryLocks.add(key);
}

/**
 * Check if an optimization path is forbidden
 */
export function isBoundaryLocked(key) {
  return boundaryLocks.has(key);
}
