import { useEffect, useState } from "react";
import AdminMarketTimeline from "./AdminMarketTimeline";

export default function AdminMarketHealth() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/admin/market-health", {
      headers: {
        "X-Admin-Key": localStorage.getItem("ADMIN_KEY"),
      },
    })
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return <div>Loading market health...</div>;

  const color =
    data.status === "GREEN"
      ? "green"
      : data.status === "YELLOW"
      ? "orange"
      : "red";

  return (
    <div style={{ padding: 24 }}>
      <h2>Market Health Dashboard</h2>

      <div style={{ marginTop: 20 }}>
        <strong>Status:</strong>{" "}
        <span style={{ color }}>{data.status}</span>
      </div>

      <div>
        <strong>Average Trust:</strong> {data.avg_trust}
      </div>

      <div>
        <strong>Recent Sales:</strong> {data.recent_sales}
      </div>

      <div>
        <strong>Interventions:</strong> {data.interventions}
      </div>

      <div>
        <strong>Collapse ETA:</strong> {data.eta}
      </div>

      <div style={{ marginTop: 10, fontSize: 12 }}>
        Last update: {new Date(data.updated_at).toLocaleString()}
      </div>

      {/* 🔽 TIMELINE */}
      <AdminMarketTimeline />
    </div>
  );
}
