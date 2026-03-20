import { useEffect, useState } from "react";
import { fetchIncidentDetails, resolveIncident } from "./authorityApi";
import ConfirmResolveModal from "./ConfirmResolveModal";
import { useRole } from "@/components/auth/useRole";

export default function AuthorityDetails({ incidentId, onClose }) {
  const [data, setData] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [escalate, setEscalate] = useState(false);
  const { role } = useRole();

  const isAuthority = role === "market_fairness_lead";

  /* ================= FETCH (HARDENED) ================= */
  useEffect(() => {
    let mounted = true;
    setData(null);

    fetchIncidentDetails(incidentId)
      .then(res => {
        if (!res?.incident) {
          console.error("Invalid incident payload", res);
          return;
        }
        if (mounted) setData(res);
      })
      .catch(err => console.error("Failed to load incident", err));

    return () => {
      mounted = false;
    };
  }, [incidentId]);

  /* ================= ESC TO CLOSE ================= */
  useEffect(() => {
    const onKey = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  /* ================= ALWAYS RENDER ================= */
  return (
    <>
      {/* OVERLAY */}
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={onClose}
      />

      {/* DRAWER */}
      <div className="fixed right-0 top-0 h-full w-[420px] bg-white shadow-xl p-5 z-50 overflow-y-auto
                      transition-transform duration-300 translate-x-0">

        {!data && (
          <div className="text-sm text-gray-500">
            Loading incident #{incidentId}…
          </div>
        )}

        {data && (() => {
          const { incident, evidence, decision_log = [] } = data;
          const latestDecision = decision_log[0];

          return (
            <>
              {/* HEADER */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold">
                    Incident #{incident.incident_id}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {incident.type} · {incident.severity} · {incident.status}
                  </p>
                </div>
                <button onClick={onClose} className="text-sm border px-3 py-1 rounded-lg">
                  Close
                </button>
              </div>

              {/* AUDIT TRACE */}
              {latestDecision?.audit_trace_id && (
                <div className="mb-4 text-xs font-mono bg-gray-100 px-3 py-1 rounded-full inline-block">
                  🧾 {latestDecision.audit_trace_id}
                </div>
              )}

              {/* EVIDENCE */}
              <Section title="Evidence Snapshot">
                <Row label="Rule" value={evidence?.trigger_rule} />
                <Row label="Signal" value={evidence?.signal} />
                <Row label="Confidence Drop" value={evidence?.confidence_drop} />
              </Section>

              {/* ESCALATION */}
              {isAuthority && incident.status !== "RESOLVED" && (
                <label className="flex items-center gap-2 text-sm mb-4">
                  <input
                    type="checkbox"
                    checked={escalate}
                    onChange={e => setEscalate(e.target.checked)}
                  />
                  Apply additional constraints
                </label>
              )}

              {/* ACTION */}
              {isAuthority && incident.status !== "RESOLVED" && (
                <button
                  onClick={() => setConfirmOpen(true)}
                  className="w-full py-2 bg-gray-900 text-white rounded-xl font-semibold"
                >
                  Confirm Decision
                </button>
              )}
            </>
          );
        })()}
      </div>

      {/* CONFIRM MODAL */}
      <ConfirmResolveModal
        open={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={async () => {
          setConfirmOpen(false);
          await resolveIncident(incidentId, {
            resolution_action: escalate ? "CONSTRAIN" : "APPROVE",
            resolved_by: role,
          });
          const refreshed = await fetchIncidentDetails(incidentId);
          setData(refreshed);
        }}
      />
    </>
  );
}

/* ================= UI HELPERS ================= */
function Section({ title, children }) {
  return (
    <div className="mb-4">
      <div className="font-semibold text-sm mb-1">{title}</div>
      <div className="bg-gray-50 border rounded-xl p-3 text-xs space-y-1">
        {children}
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div>
      <b>{label}:</b> {value ?? "—"}
    </div>
  );
}
