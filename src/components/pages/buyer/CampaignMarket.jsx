import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import {
  getCampaign,
  joinCampaign,
  getRecentJoins,
  getMomentum
} from "../../../lib/campaignApi";

export default function CampaignPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const ref = searchParams.get("ref");

  const [campaign, setCampaign] = useState(null);
  const [recent, setRecent] = useState([]);
  const [momentum, setMomentum] = useState(null);

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [city, setCity] = useState("");

  const [joined, setJoined] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadPage();
  }, [id]);

  async function loadPage() {
    try {
      const campaignData = await getCampaign(id);
      setCampaign(campaignData);
    } catch (err) {
      console.error("Failed to load campaign", err);
    }

    try {
      const recentData = await getRecentJoins(id);
      setRecent(recentData.items || []);
    } catch (err) {
      console.error("Failed to load recent joins", err);
    }

    try {
      const momentumData = await getMomentum(id);
      setMomentum(momentumData.momentum);
    } catch (err) {
      console.error("Failed to load momentum", err);
    }
  }

  async function handleJoin() {
    try {
      const data = await joinCampaign(id, {
        email,
        first_name: firstName,
        city,
        referral_source: ref
      });

      setJoined(data);
      await loadPage();
    } catch (err) {
      console.error("Join failed", err);
    }
  }

  if (!campaign) {
    return <div>Loading campaign...</div>;
  }

  const finalTarget = campaign.price_ladder.length
    ? campaign.price_ladder[campaign.price_ladder.length - 1].required_commitments
    : 0;

  const progress = finalTarget
    ? (campaign.market.buyers_joined / finalTarget) * 100
    : 0;

  const shareLink = joined
    ? `${window.location.origin}/campaign/${id}?ref=${joined.referral_code}`
    : `${window.location.origin}/campaign/${id}`;

  const shareText = `We are unlocking a group price for ${campaign.campaign.title}. Current buyers: ${campaign.market.buyers_joined}. Join here: ${shareLink}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Copy failed", err);
    }
  }

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: 20 }}>
      <h2>{campaign.campaign.title}</h2>

      <p>Retail price: ${campaign.campaign.base_price}</p>
      <p>Current price: ${campaign.market.current_price}</p>

      {momentum && (
        <p style={{ color: "#ff6d00", fontWeight: 600 }}>
          🔥 {momentum.buyers_last_day} buyers joined today
        </p>
      )}

      <p>
        {campaign.market.next_unlock_price
          ? `Next unlock: $${campaign.market.next_unlock_price} at ${campaign.market.next_unlock} buyers`
          : "Final price unlocked"}
      </p>

      <h4>
        Buyers Joined: {campaign.market.buyers_joined} / {finalTarget}
      </h4>

      <div
        style={{
          width: "100%",
          height: "12px",
          background: "#eee",
          marginBottom: "20px",
          borderRadius: 999
        }}
      >
        <div
          style={{
            width: `${Math.min(progress, 100)}%`,
            height: "12px",
            background: "#00c853",
            borderRadius: 999
          }}
        />
      </div>

      <h3>Price Unlock Ladder</h3>

      {campaign.price_ladder.map((b) => {
        const price = campaign.campaign.base_price * (1 - b.discount_percent / 100);

        return (
          <div key={b.id} style={{ marginBottom: 6 }}>
            {b.required_commitments} buyers → ${price.toFixed(0)}
            {b.unlocked && (
              <span style={{ color: "green", marginLeft: 10 }}>unlocked</span>
            )}
          </div>
        );
      })}

      <div
        style={{
          marginTop: 24,
          marginBottom: 24,
          padding: 16,
          border: "1px solid #eee",
          borderRadius: 12
        }}
      >
        <h3>Recent activity</h3>

        {recent.length ? (
          recent.map((j, i) => (
            <div key={i} style={{ marginBottom: 8 }}>
              {j.city ? `${j.name} from ${j.city}` : j.name} joined
            </div>
          ))
        ) : (
          <div>No recent joins yet.</div>
        )}
      </div>

      {!joined && (
        <div
          style={{
            padding: 16,
            border: "1px solid #eee",
            borderRadius: 12
          }}
        >
          <h3>Join Campaign</h3>

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ display: "block", marginBottom: 10, width: "100%", padding: 10 }}
          />

          <input
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            style={{ display: "block", marginBottom: 10, width: "100%", padding: 10 }}
          />

          <input
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{ display: "block", marginBottom: 14, width: "100%", padding: 10 }}
          />

          <button onClick={handleJoin}>JOIN CAMPAIGN</button>
        </div>
      )}

      {joined && (
        <div
          style={{
            marginTop: 24,
            padding: 16,
            border: "1px solid #eee",
            borderRadius: 12
          }}
        >
          <h3>You joined the campaign</h3>

          <p>{joined.buyers_joined} buyers joined so far.</p>

          {joined.next_unlock_price ? (
            <p>
              Only {joined.buyers_needed_for_next_unlock} more buyers needed to unlock $
              {joined.next_unlock_price}
            </p>
          ) : (
            <p>Final price unlocked.</p>
          )}

          <h4>Invite Friends</h4>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>

          <br />
          <br />

          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(shareLink)}&text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noreferrer"
          >
            Telegram
          </a>

          <br />
          <br />

          <button onClick={copyLink}>Copy Link</button>
          {copied && <span style={{ marginLeft: 10 }}>Copied</span>}
        </div>
      )}
    </div>
  );
}