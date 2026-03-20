export default function AuthorityConsole() {
  const pending = [
    {
      id: "DEC-001",
      reason: "Low confidence decision",
      waiting: "12 min",
    },
    {
      id: "DEC-004",
      reason: "Policy boundary breach",
      waiting: "27 min",
    },
  ];

  return (
    <section>
      <h2 className="text-base font-semibold mb-4">
        Authority Console
      </h2>

      <div className="bg-white border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="text-left px-4 py-2">Decision ID</th>
              <th className="text-left px-4 py-2">Reason</th>
              <th className="text-left px-4 py-2">Waiting Time</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((item) => (
              <tr
                key={item.id}
                className="border-t hover:bg-slate-50"
              >
                <td className="px-4 py-2 font-mono">
                  {item.id}
                </td>
                <td className="px-4 py-2">
                  {item.reason}
                </td>
                <td className="px-4 py-2">
                  {item.waiting}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
