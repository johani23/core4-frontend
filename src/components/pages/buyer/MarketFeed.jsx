import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getCampaigns } from "@/lib/campaignApi";
import {
  createRequest,
  getRequests,
  createCampaignFromRequest
} from "@/lib/marketApi";

export default function MarketFeed() {
  const [markets, setMarkets] = useState([]);
  const [requests, setRequests] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [creatingCampaign, setCreatingCampaign] = useState(false);

  useEffect(() => {
    loadAll();

    const interval = setInterval(loadAll, 10000);
    return () => clearInterval(interval);
  }, []);

  async function loadAll() {
    try {
      const [campaignData, requestData] = await Promise.all([
        getCampaigns(),
        getRequests()
      ]);

      setMarkets(campaignData || []);
      setRequests(requestData || []);
    } catch (err) {
      console.error("Failed to load market feed", err);
    }
  }

  async function handleSubmit() {
    if (!query.trim()) return;

    try {
      setLoading(true);

      await createRequest({ query });

      setQuery("");
      await loadAll();
    } catch (err) {
      console.error("Failed to submit request", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateCampaign(queryText) {
    try {
      setCreatingCampaign(true);
      await createCampaignFromRequest(queryText);
      await loadAll();
      alert("Campaign created successfully");
    } catch (err) {
      console.error("Failed to create campaign from request", err);
    } finally {
      setCreatingCampaign(false);
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>🔥 Markets Forming Now</h1>

      {/* ================= REQUEST INPUT ================= */}
      <div
        style={{
          marginTop: 20,
          marginBottom: 30,
          padding: 20,
          border: "1px solid #eee",
          borderRadius: 12
        }}
      >
        <h3>💡 What are you looking for?</h3>

        <input
          placeholder="e.g. iPhone 15 under 3000 SAR"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: 12,
            width: "100%",
            marginTop: 10,
            borderRadius: 8,
            border: "1px solid #ddd"
          }}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            marginTop: 10,
            padding: "12px 20px",
            background: "#10b981",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </div>

      {/* ================= TRENDING DEMAND ================= */}
      {requests.length > 0 && (
        <div style={{ marginBottom: 40 }}>
          <h2>🔥 Trending Demand</h2>

          <ul style={{ paddingLeft: 16 }}>
            {requests.map((r, index) => (
              <li key={index} style={{ marginBottom: 10 }}>
                {r.query} — <b>{r.count} people</b>

                {r.campaign_id ? (
                  <Link
                    to={`/campaign/${r.campaign_id}`}
                    style={{ marginLeft: 10, color: "#10b981" }}
                  >
                    View Campaign →
                  </Link>
                ) : (
                  <button
                    onClick={() => handleCreateCampaign(r.query)}
                    disabled={creatingCampaign}
                    style={{
                      marginLeft: 10,
                      padding: "4px 10px",
                      background: "#10b981",
                      color: "white",
                      border: "none",
                      borderRadius: 6,
                      cursor: "pointer"
                    }}
                  >
                    {creatingCampaign ? "Creating..." : "Create Campaign"}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ================= CAMPAIGNS ================= */}
      {markets.map((m) => (
        <div
          key={m.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: 12,
            padding: 20,
            marginBottom: 20
          }}
        >
          <h2>{m.title}</h2>

          <p>
            Buyers joined: <b>{m.buyers_joined ?? 0}</b>
          </p>

          <p>
            Current price: <b>{m.current_price} SAR</b>
          </p>

          <Link to={`/campaign/${m.id}`}>
            View Campaign
          </Link>
        </div>
      ))}
    </div>
  );
}