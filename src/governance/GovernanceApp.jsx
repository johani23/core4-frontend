import AppLayout from "./layout/AppLayout";
import Overview from "./pages/Overview";
import DecisionStream from "./pages/DecisionStream";
import DecisionDetail from "./pages/DecisionDetail";
import AuthorityConsole from "./pages/AuthorityConsole";
import AuditLog from "./pages/AuditLog";

export default function GovernanceApp() {
  return (
    <AppLayout>
      <Overview />
      <DecisionStream />
      <DecisionDetail />
      <AuthorityConsole />
      <AuditLog />
    </AppLayout>
  );
}
