// ============================================================================
// 🔌 useTribeSignals — fetch buyer-visible trust signals
// ============================================================================

import { useEffect, useState } from "react";

export function useTribeSignals(productId) {
  const [signal, setSignal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productId) return;

    async function load() {
      try {
        const res = await fetch(`/api/products/${productId}/tribe-signals`);
        if (!res.ok) throw new Error("No tribe signals");
        const data = await res.json();
        setSignal(data);
      } catch {
        setSignal(null);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [productId]);

  return { signal, loading };
}
