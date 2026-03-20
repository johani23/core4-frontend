export function useRole() {
  // MVP: hardcoded – later from auth / JWT
  return {
    role: "market_fairness_lead",
    isAuthority: true,
  };
}
