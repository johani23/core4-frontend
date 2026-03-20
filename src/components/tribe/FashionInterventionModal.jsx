// ============================================================================
// 💚 Core4.AI — Fashion Tribe Intervention Modal
// Purpose:
// - Gentle pause during high-tension decisions
// - Product recall (what am I deciding on?)
// - Value reminder (without selling or pressure)
// - No blocking, no enforcement
// ============================================================================

import React from "react";
import { emitTribeSignal } from "@/utils/tribeSignals";

export default function FashionInterventionModal({
  open,
  product,
  onProceed,
  onPause,
}) {
  if (!open) return null;

  const handleProceed = () => {
    emitTribeSignal({
      tribeId: "fashion",
      signalType: "user_proceeded",
      source: "buyer",
      meta: {
        afterIntervention: true,
        productId: product?.id,
      },
    });
    onProceed?.();
  };

  const handlePause = () => {
    emitTribeSignal({
      tribeId: "fashion",
      signalType: "user_paused",
      source: "buyer",
      meta: {
        afterIntervention: true,
        productId: product?.id,
      },
    });
    onPause?.();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        {/* Product Recall */}
        {product && (
          <div style={styles.productBox}>
            <img
              src={product.img}
              alt={product.name}
              style={styles.productImage}
            />
            <div style={styles.productInfo}>
              <div style={styles.productName}>{product.name}</div>
              <div style={styles.productPrice}>SAR {product.price}</div>
            </div>
          </div>
        )}

        {/* Copy */}
        <h3 style={styles.title}>خلّينا نوقف لحظة</h3>

        <p style={styles.text}>واضح أنك مهتم بهذا الخيار.</p>
        <p style={styles.text}>
          أحيانًا التريّث القصير يساعدنا نختار بثقة أكبر.
        </p>

        {/* Value reminder (distinguished feature) */}
        <p style={styles.valueHint}>
          هذا النوع من التريّث غير متوفر عادةً عند الشراء المباشر.
        </p>

        {/* Actions */}
        <button style={styles.primaryButton} onClick={handleProceed}>
          أكمّل
        </button>

        <button style={styles.secondaryButton} onClick={handlePause}>
          أفكّر شوي
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.35)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },

  modal: {
    background: "#fff",
    borderRadius: 12,
    padding: 24,
    width: "90%",
    maxWidth: 360,
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  },

  // Product recall styles
  productBox: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 10,
    background: "#f7f7f7",
    marginBottom: 16,
  },

  productImage: {
    width: 64,
    height: 64,
    objectFit: "cover",
    borderRadius: 8,
  },

  productInfo: {
    textAlign: "right",
    flex: 1,
  },

  productName: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 4,
  },

  productPrice: {
    fontSize: 13,
    color: "#16a34a",
  },

  // Copy styles
  title: {
    marginBottom: 12,
    fontSize: 20,
  },

  text: {
    margin: "6px 0",
    color: "#444",
    fontSize: 15,
  },

  valueHint: {
    marginTop: 8,
    fontSize: 13,
    color: "#6b7280", // رمادي هادئ
  },

  // Actions
  primaryButton: {
    marginTop: 16,
    width: "100%",
    padding: "10px 0",
    background: "#6d28d9", // بنفسجي هادئ
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: 16,
    cursor: "pointer",
  },

  secondaryButton: {
    marginTop: 8,
    background: "transparent",
    border: "none",
    color: "#555",
    fontSize: 14,
    cursor: "pointer",
  },
};
