import { useEffect, useState } from "react";
import { getRecentJoins } from "@/lib/campaignApi";

export default function LiveJoins({ campaignId }) {

  const [joins, setJoins] = useState([]);

  useEffect(() => {

    async function loadJoins() {

      try {

        const data = await getRecentJoins(campaignId);

        // Support both array or {joins:[]}
        const list = Array.isArray(data) ? data : data.joins;

        setJoins(list || []);

      } catch (err) {

        console.error("Failed to load joins", err);

      }

    }

    loadJoins();

    const interval = setInterval(loadJoins, 10000);

    return () => clearInterval(interval);

  }, [campaignId]);

  if (!joins.length) return null;

  return (

    <div style={{ marginTop: 30 }}>

      <h3>🔥 People Joining Now</h3>

      <ul>

        {joins.map((j) => (

          <li key={j.id || j.email || Math.random()}>

            {j.name || j.first_name} joined {j.time_ago}

          </li>

        ))}

      </ul>

    </div>

  );

}