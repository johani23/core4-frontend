import React, { createContext, useContext, useState } from "react";

const AuthorityContext = createContext(null);

export function AuthorityProvider({ children }) {
  const [authority, setAuthority] = useState({
    enabled: false,
    role: null, // e.g. "market_fairness_lead"
  });

  return (
    <AuthorityContext.Provider value={{ authority, setAuthority }}>
      {children}
    </AuthorityContext.Provider>
  );
}

export function useAuthority() {
  return useContext(AuthorityContext);
}
