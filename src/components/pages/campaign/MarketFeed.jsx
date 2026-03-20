import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function MarketFeed() {
  const [campaigns, setCampaigns] = useState([]);
  const [momentum, setMomentum] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMarketFeed() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/campaign/");
        const data = await res.json();

        const campaignList = data.campaigns || [];
        setCampaigns(campaignList);

        const momentumMap = {};

        for (const c of campaignList) {
          try {
            const mRes = await fetch(
              `http://127.0.0.1:8000/api/campaign/${c.id}/momentum`
            );
            const mData = await mRes.json();
            momentumMap[c.id] = mData.momentum;
          } catch (err) {
            console.error(`Failed to load momentum for campaign ${c.id}`, err);
          }
        }

        setMomentum(momentumMap);
      } catch (err) {
        console.error("Failed to load market feed", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMarketFeed();
  }, []);

  if (loading) {
    return <div>Loading markets...</div>;
  }

  if (!campaigns.length) {
    return <div>No active markets yet.</div>;
  }

  return (
    <div className="market-feed" style={{ maxWidth: 900, margin: "0 auto" }}>
      <h2>Markets Forming Now</h2>

      {campaigns.map((campaign) => {
        const progress = campaign.final_target
          ? Math.min((campaign.buyers_joined / campaign.final_target) * 100, 100)
          : 0;

        const m = momentum[campaign.id];

        return (
          <div
            key={campaign.id}
            className="campaign-card"
            style={{
              border: "1px solid #ddd",
              borderRadius: 12,
              padding: 16,
              marginBottom: 16
            }}
          >
            <h3>{campaign.title}</h3>

            <p>Retail Price: ${campaign.retail_price}</p>
            <p>Current Price: ${campaign.current_price}</p>

            {m && (
              <p style={{ color: "#ff6d00", fontWeight: 600 }}>
                🔥 {m.buyers_last_hour} buyers joined in the last hour
              </p>
            )}

            <p>
              {campaign.next_unlock_price
                ? `Next Unlock: $${campaign.next_unlock_price} at ${campaign.next_unlock_threshold} buyers`
                : "Final price unlocked"}
            </p>

            <p>
              Buyers Joined: {campaign.buyers_joined} / {campaign.final_target}
            </p>

            <div
              style={{
                width: "100%",
                height: "10px",
                background: "#eee",
                marginBottom: "10px",
                borderRadius: 999
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "10px",
                  background: "#00c853",
                  borderRadius: 999
                }}
              />
            </div>

            <Link to={`/campaign/${campaign.id}`}>View Campaign</Link>
          </div>
        );
      })}
    </div>
  );
}