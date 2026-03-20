export default function AuditLog() {
  const logs = [
    {
      time: "2026-01-22 10:14",
      actor: "AI Engine",
      action: "REJECT",
      note: "Confidence below threshold",
    },
    {
      time: "2026-01-22 10:16",
      actor: "Risk Officer",
      action: "OVERRIDE → APPROVE",
      note: "Verified income manually",
    },
  ];

  return (
    <section>
      <h2 className="text-base font-semibold mb-4">
        Audit Log
      </h2>

      <div className="bg-white border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="text-left px-4 py-2">Time</th>
              <th className="text-left px-4 py-2">Actor</th>
              <th className="text-left px-4 py-2">Action</th>
              <th className="text-left px-4 py-2">Notes</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, idx) => (
              <tr
                key={idx}
                className="border-t hover:bg-slate-50"
              >
                <td className="px-4 py-2 font-mono">
                  {log.time}
                </td>
                <td className="px-4 py-2">
                  {log.actor}
                </td>
                <td className="px-4 py-2 font-semibold">
                  {log.action}
                </td>
                <td className="px-4 py-2 text-slate-600">
                  {log.note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
