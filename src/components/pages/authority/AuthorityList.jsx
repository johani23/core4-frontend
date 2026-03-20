import { useEffect, useMemo, useState } from "react";
import { fetchIncidents } from "./authorityApi";

function Badge({ color, children }) {
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${color}`}>
      <span className="w-2 h-2 rounded-full bg-current opacity-70" />
      {children}
    </span>
  );
}

export default function AuthorityList({ selectedId, onSelect }) {
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    fetchIncidents().then(data => {
      data.sort((a, b) =>
        a.status === b.status
          ? b.incident_id - a.incident_id
          : a.status === "OPEN" ? -1 : 1
      );
      setIncidents(data);
    });
  }, []);

  const filtered = useMemo(() => incidents, [incidents]);

  return (
    <div className="p-4">
      <div className="mb-3 text-xs text-gray-500">
        Selecting an incident opens its audit record
      </div>

      <table className="w-full text-sm">
        <thead className="border-b text-gray-500">
          <tr>
            <th className="text-left py-2">ID</th>
            <th className="text-left py-2">Type</th>
            <th className="text-left py-2">Severity</th>
            <th className="text-left py-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(i => (
            <tr
              key={i.incident_id}
              className={`border-b hover:bg-gray-50 ${
                selectedId === i.incident_id ? "bg-indigo-50" : ""
              }`}
            >
              <td
                className="py-3 font-bold cursor-pointer text-indigo-600 hover:underline"
                onClick={() => onSelect(i.incident_id)}
              >
                {i.incident_id}
              </td>
              <td>{i.type}</td>
              <td>
                <Badge color="bg-red-100 text-red-700">
                  {i.severity}
                </Badge>
              </td>
              <td>
                <Badge color="bg-green-100 text-green-700">
                  {i.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
