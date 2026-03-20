import StatusBadge from "../components/StatusBadge";

export default function DecisionStream() {
  const decisions = [
    {
      id: "DEC-001",
      type: "Credit Assessment",
      confidence: 62,
      status: "FLAGGED",
    },
    {
      id: "DEC-002",
      type: "Fraud Detection",
      confidence: 98,
      status: "AUTO",
    },
    {
      id: "DEC-003",
      type: "Limit Adjustment",
      confidence: 71,
      status: "OVERRIDDEN",
    },
  ];

  return (
    <section>
      <h2 className="text-base font-semibold mb-4">
        Decision Stream
      </h2>

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="text-left px-4 py-2">Decision ID</th>
              <th className="text-left px-4 py-2">Type</th>
              <th className="text-left px-4 py-2">Confidence</th>
              <th className="text-left px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {decisions.map((d) => (
              <tr
                key={d.id}
                className="border-t hover:bg-slate-50"
              >
                <td className="px-4 py-2 font-mono">
                  {d.id}
                </td>
                <td className="px-4 py-2">
                  {d.type}
                </td>
                <td className="px-4 py-2">
                  {d.confidence}%
                </td>
                <td className="px-4 py-2">
                  <StatusBadge status={d.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
