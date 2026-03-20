import { useEffect, useState } from "react";



export default function AdminMarketTimeline() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("/api/admin/market-timeline", {
      headers: {
        "X-Admin-Key": localStorage.getItem("ADMIN_KEY"),
      },
    })
      .then((res) => res.json())
      .then((data) => setEvents(data.reverse()));
  }, []);

  if (!events.length) {
    return <div>No market history yet.</div>;
  }

  return (
    <div style={{ marginTop: 24 }}>
      <h3>Market Timeline</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {events.map((e, idx) => (
          <li
            key={idx}
            style={{
              padding: "8px 12px",
              marginBottom: 8,
              borderLeft: `4px solid ${
                e.status === "GREEN"
                  ? "green"
                  : e.status === "YELLOW"
                  ? "orange"
                  : "red"
              }`,
              background: "#fafafa",
            }}
          >
            <div>
              <strong>{e.status}</strong> — Trust: {e.avg_trust} | Sales:{" "}
              {e.recent_sales}
            </div>
            <div style={{ fontSize: 12, color: "#666" }}>
              {new Date(e.timestamp).toLocaleString()}
              {e.interventions_triggered && " • Intervention triggered"}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
