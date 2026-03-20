import { useEffect, useState } from "react";
import AuthorityList from "./AuthorityList";
import AuthorityDetails from "./AuthorityDetails";
import { fetchAuthorityOverview } from "./authorityApi";
import { useRole } from "@/components/auth/useRole";

const AUTHORITY_ROLES = [
  "market_fairness_lead",
  "compliance_officer",
  "risk_committee",
];

export default function AuthorityPage() {
  const [selectedIncidentId, setSelectedIncidentId] = useState(null);
  const [overview, setOverview] = useState(null);
  const { role } = useRole();

  const isAuthority = AUTHORITY_ROLES.includes(role);

  useEffect(() => {
    fetchAuthorityOverview().then(setOverview);
  }, []);

  if (!isAuthority) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-xl font-semibold">Authority Console</h1>
        <p className="text-sm text-gray-500">
          Restricted to authorized governance roles.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 ltr">
      {/* HEADER */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-3">
            Authority Console
            <span className="px-3 py-1 rounded-full text-xs bg-indigo-50 text-indigo-700">
              🛡 Authority Mode
            </span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Incidents, evidence, audit trail, and human authority override
          </p>
        </div>

        {/* KPIs */}
        <div className="flex gap-4">
          <KPI
            label="Open Incidents"
            value={overview?.summary?.open_incidents ?? 0}
          />
          <KPI
            label="Critical"
            value={overview?.summary?.critical_incidents ?? 0}
            critical
          />
        </div>
      </div>

      {/* INCIDENT TABLE */}
      <div className="bg-white rounded-2xl border shadow-sm">
        <AuthorityList
          selectedId={selectedIncidentId}
          onSelect={setSelectedIncidentId}
        />
      </div>

      {/* DRAWER */}
      {selectedIncidentId && (
        <AuthorityDetails
          incidentId={selectedIncidentId}
          onClose={() => setSelectedIncidentId(null)}
        />
      )}
    </div>
  );
}

function KPI({ label, value, critical }) {
  return (
    <div
      className={`rounded-xl border px-5 py-4 min-w-[160px] ${
        critical && value > 0 ? "bg-red-50 border-red-300" : "bg-white"
      }`}
    >
      <div className="text-xs text-gray-500">{label}</div>
      <div
        className={`text-3xl font-bold ${
          critical && value > 0 ? "text-red-600" : "text-gray-900"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
