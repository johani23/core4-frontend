import { DEMO_MODE, DEMO_SETTINGS } from "@/config/demoConfig";
import { demoMIT } from "@/demo/seedMIT";
import { demoProduct } from "@/demo/seedProduct";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// --------------------------------------------------
// Product loader (DEMO-safe, decision-respecting)
// --------------------------------------------------
export async function getProduct(productId) {
  if (DEMO_MODE && !productId) {
    await sleep(DEMO_SETTINGS.latency);
    return null; // ✅ لا تفترض وجود منتج
  }

  if (DEMO_MODE && productId === "demo") {
    await sleep(DEMO_SETTINGS.latency);
    return demoProduct;
  }

  const res = await fetch(`/api/merchant/products/${productId}`);
  if (!res.ok) return null;
  return res.json();
}

// --------------------------------------------------
// MIT loader (DEMO-safe)
// --------------------------------------------------
export async function getMIT(productId) {
  if (DEMO_MODE && !productId) {
    await sleep(DEMO_SETTINGS.latency);
    return { status: "not_ready" };
  }

  if (DEMO_MODE && productId === "demo") {
    await sleep(DEMO_SETTINGS.latency);
    return demoMIT;
  }

  const res = await fetch(`/api/merchant/products/${productId}/mit`);
  if (!res.ok) return { status: "not_ready" };
  return res.json();
}
