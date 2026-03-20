import AuthorityActionPanel from "../components/AuthorityActionPanel";

export default function DecisionDetail() {
  return (
    <section>
      <h2 className="text-base font-semibold mb-4">
        Decision Detail
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Summary */}
        <div className="bg-white border rounded-lg p-4">
          <h3 className="text-sm font-semibold mb-2">
            Decision Summary
          </h3>
          <p className="text-sm text-slate-700">
            <strong>AI Recommendation:</strong> Reject
          </p>
          <p className="text-sm text-slate-700">
            <strong>Confidence:</strong> 62%
          </p>
          <p className="text-sm text-slate-700">
            <strong>Risk Signal:</strong> Income anomaly
          </p>
        </div>

        {/* Explanation */}
        <div className="bg-white border rounded-lg p-4 lg:col-span-1">
          <h3 className="text-sm font-semibold mb-2">
            Explanation
          </h3>
          <ul className="text-sm text-slate-700 list-disc pl-4 space-y-1">
            <li>Declared income deviates from peer cluster</li>
            <li>Recent employment change detected</li>
            <li>Historical approval pattern mismatch</li>
          </ul>
        </div>

        {/* Human Action */}
        <AuthorityActionPanel />
      </div>
    </section>
  );
}
