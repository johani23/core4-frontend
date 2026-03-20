import React from "react";

export default function IncidentDrawer({ open, onClose, data }) {
  if (!data || !data.incident) return null;

  const { incident, evidence, decision_log = [], timeline = [] } = data;
  const latestDecision = decision_log[0];

  const incidentId = incident.incident_id; // ✅ FIX

  const exportPDF = () => {
    window.open(`/api/incidents/${incidentId}/report`, "_blank");
  };

  return (
    <div
      className={`
        fixed inset-0 z-50
        transition-opacity duration-300
        ${open ? "bg-black/30 opacity-100" : "opacity-0 pointer-events-none"}
      `}
      onClick={onClose}
    >
      <div
        className={`
          absolute right-0 top-0 h-full w-[420px] bg-white shadow-xl p-6 overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
        onClick={(e) => e.stopPropagation()}
      >

        {/* ================= HEADER ================= */}
        <div className="flex justify-between items-start mb-2">
          <div>
            <h2 className="text-lg font-semibold">
              Commerce Alert #{incidentId}
            </h2>
            <div className="text-xs text-gray-500">
              Zed pricing decision · Review & act
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black transition"
          >
            ✕
          </button>
        </div>

        {/* ================= AUDIT TRACE ================= */}
        {latestDecision?.audit_trace_id && (
          <div className="mb-4">
            <span
              title="Immutable reference"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full
                         bg-gray-100 text-gray-800 text-xs font-mono"
            >
              🧾 Audit Trace
              <span className="font-semibold">
                {latestDecision.audit_trace_id}
              </span>
            </span>
          </div>
        )}

        {/* ================= META ================= */}
        <div className="mb-4 text-sm space-y-1">
          <div><b>Alert Type:</b> {incident.incident_type}</div>
          <div><b>Business Impact:</b> {incident.severity}</div>
          <div><b>Status:</b> {incident.status}</div>
        </div>

        {/* ================= EVIDENCE ================= */}
        <section className="mb-6">
          <h3 className="font-medium mb-2">📌 Why Zed paused this</h3>
          <div className="text-sm space-y-1 bg-gray-50 p-3 rounded">
            <div><b>Triggered Rule:</b> {evidence?.trigger_rule ?? "—"}</div>
            <div><b>Signal:</b> {evidence?.signal ?? "—"}</div>
            <div><b>Confidence Drop:</b> {evidence?.confidence_drop ?? "—"}</div>
          </div>
        </section>

        {/* ================= DECISIONS ================= */}
        <section className="mb-6">
          <h3 className="font-medium mb-2">🧠 Zed Action History</h3>

          {decision_log.length === 0 && (
            <div className="text-sm text-gray-400">
              No actions taken yet.
            </div>
          )}

          {decision_log.map((d, i) => (
            <div key={i} className="text-sm mb-3 border-b pb-2">
              <div>
                <b>{d.action}</b> by {d.actor}
              </div>
              {d.intent && (
                <div className="text-gray-600 text-xs">
                  {d.intent}
                </div>
              )}
              <div className="text-xs text-gray-400">
                {new Date(d.timestamp).toLocaleString()}
              </div>
            </div>
          ))}
        </section>

        {/* ================= CTA ================= */}
        <div className="flex gap-2">
          <button className="flex-1 bg-green-600 text-white py-2 rounded">
            Proceed Anyway
          </button>
          <button className="flex-1 bg-yellow-500 text-black py-2 rounded">
            Apply Zed Recommendation
          </button>
          <button className="flex-1 bg-red-600 text-white py-2 rounded">
            Cancel Change
          </button>
        </div>

        {/* ================= FOOTER ================= */}
        <div className="mt-4 text-xs text-gray-400">
          Zed explains every high-impact pricing decision.
        </div>

      </div>
    </div>
  );
}
