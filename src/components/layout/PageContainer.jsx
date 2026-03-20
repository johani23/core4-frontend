// ============================================================================
// 💚 Core4.AI – PageContainer (Layout Wrapper)
// Purpose: Safe layout wrapper (no logic, no side effects)
// ============================================================================

import React from "react";

export default function PageContainer({ children }) {
  return (
    <div className="page-container">
      {children}
    </div>
  );
}
