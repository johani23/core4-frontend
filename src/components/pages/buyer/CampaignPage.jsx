// ============================================================================
// 💚 Core4.AI – CampaignPage (WORLD-CLASS VERSION)
// Real pricing + premium UX + live market feel
// ============================================================================

import React, { useEffect, useMemo, useState } from "react";
import { useParams, useLocation } from "react-router-dom";

import {
  getCampaign,
  getRecentJoins,
  getOfferState,
  commitToOffer,
  getCampaignOffers
} from "@/api/Api";

import ReferralBox from "@/components/campaign/ReferralBox";
import UnlockProgress from "@/components/campaign/UnlockProgress";

// -----------------------------------------------------------------------------
function resolveOfferId(campaignId) {
  return Number(campaignId);
}

export default function CampaignPage() {
  const { id } = useParams();
  const location = useLocation();

  const offerId = resolveOfferId(id);

  const [campaign, setCampaign] = useState(null);
  const [engine, setEngine] = useState(null);
  const [recentJoins, setRecentJoins] = useState([]);

  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  const [joined, setJoined] = useState(false);
  const [offers, setOffers] = useState([]);

  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);
  const [myImpact, setMyImpact] = useState(0);

  function getReferralFromUrl() {
    const params = new URLSearchParams(location.search);
    return params.get("ref");
  }

  const referralCode = getReferralFromUrl();

  const localReferralLink = useMemo(() => {
    const personalCode =
      localStorage.getItem(`ref_${id}`) ||
      `ref_${Math.random().toString(36).slice(2, 8)}`;

    localStorage.setItem(`ref_${id}`, personalCode);

    return `${window.location.origin}/campaign/${id}?ref=${personalCode}`;
  }, [id]);

  useEffect(() => {
    loadData();
  }, [id]);

  useEffect(() => {
    const alreadyJoined = localStorage.getItem(`joined_${id}`);
    setJoined(!!alreadyJoined);
  }, [id]);

  useEffect(() => {
    if (!offerId) return;

    const interval = setInterval(() => {
      loadEngineOnly();
    }, 3000);

    return () => clearInterval(interval);
  }, [offerId]);

  async function loadData() {
    try {
      setLoading(true);

      const [campaignData, joinsData, engineData, offersData] =
        await Promise.all([
          getCampaign(id),
          getRecentJoins(id),
          getOfferState(offerId),
          getCampaignOffers(id),
        ]);

      setCampaign(campaignData);
      setRecentJoins(joinsData?.items || []);
      setEngine(engineData);
      setOffers(offersData || []);
    } catch (err) {
      console.error("Failed to load campaign page", err);
    } finally {
      setLoading(false);
    }
  }

  async function loadEngineOnly() {
    try {
      const engineData = await getOfferState(offerId);
      setEngine(engineData);
    } catch (err) {
      console.error("Engine refresh failed", err);
    }
  }

  async function handleJoin() {
    if (joined || joining) return;

    if (!email) {
      alert("Email is required");
      return;
    }

    try {
      setJoining(true);

      setEngine((prev) => ({
        ...prev,
        commitments_count: (prev?.commitments_count || 0) + 1,
      }));

      await commitToOffer(offerId, {
        buyer_id: email.trim().toLowerCase(),
        quantity: 1,
        commitment_type: "SOFT",
      });

      localStorage.setItem(`joined_${id}`, "true");
      setJoined(true);
      setMyImpact(1);

      await Promise.all([loadEngineOnly(), refreshRecentJoins()]);
    } catch (err) {
      console.error("Join failed", err);
      await loadEngineOnly();
      alert("Join failed");
    } finally {
      setJoining(false);
    }
  }

  async function refreshRecentJoins() {
    try {
      const joinsData = await getRecentJoins(id);
      setRecentJoins(joinsData?.items || []);
    } catch {}
  }

  function copyLink() {
    navigator.clipboard.writeText(localReferralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function getNextBracket() {
    return engine?.brackets?.find((b) => !b.unlocked) || null;
  }

  function getProgressPercent() {
    const next = getNextBracket();
    if (!engine || !next) return 100;

    return Math.min(
      100,
      Math.round(engine.commitments_count / next.required_commitments * 100)
    );
  }

  if (loading) return <div style={{ padding: 40 }}>Loading...</div>;
  if (!campaign?.campaign) return <div style={{ padding: 40 }}>Not found</div>;

  const campaignInfo = campaign.campaign;

  // 🔥 REAL PRICING
  const bestOfferPrice =
    offers.length > 0
      ? Math.min(...offers.map((o) => o.price))
      : null;

  const retailPrice =
    campaign.base_price ??
    campaignInfo.retail_price ??
    bestOfferPrice ??
    0;

  const currentPrice =
    bestOfferPrice ??
    engine?.current_price ??
    retailPrice;

  const buyers = engine?.commitments_count ?? 0;
  const nextBracket = getNextBracket();
  const nextUnlock = nextBracket?.required_commitments ?? buyers;
  const remaining = Math.max(nextUnlock - buyers, 0);
  const savings = Math.max(retailPrice - currentPrice, 0);
  const progressPercent = getProgressPercent();

  return (
    <div style={{ maxWidth: 760, margin: "auto", padding: 30 }}>

      <h1 style={{ fontSize: 28, marginBottom: 10 }}>
        {campaignInfo.title}
      </h1>

      {/* HERO */}
      <div
        style={{
          padding: 24,
          borderRadius: 20,
          background: "linear-gradient(135deg,#f0fdf4,#ecfeff)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ fontSize: 42, fontWeight: 800, color: "#059669" }}>
          {currentPrice} SAR
        </div>

        <div style={{ textDecoration: "line-through", color: "#9ca3af" }}>
          {retailPrice} SAR
        </div>

        <div
          style={{
            background: "#d1fae5",
            padding: "6px 12px",
            borderRadius: 999,
            display: "inline-block",
            marginTop: 8,
            fontWeight: 700,
          }}
        >
          Save {savings} SAR 💰
        </div>

        <p style={{ marginTop: 10 }}>
          Price drops as demand grows and merchants compete
        </p>
      </div>

      {/* MERCHANTS */}
      {offers.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <h3>
            🏪 Live Competition
            <span style={{ color: "red", marginLeft: 6 }}>●</span>
          </h3>

          {offers.sort((a,b)=>a.price-b.price).map((o,i)=>(
            <div key={o.id} style={{
              padding:12,
              marginTop:8,
              borderRadius:12,
              background: i===0 ? "#ecfdf5" : "#fff",
              border:"1px solid #eee"
            }}>
              Merchant {o.merchant_id} — {o.price} SAR {i===0 && "🔥"}
            </div>
          ))}
        </div>
      )}

      <UnlockProgress buyers={buyers} nextUnlock={nextUnlock || 1} />

      {/* CTA */}
      {!joined && (
        <input
          placeholder="Enter email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          style={{ padding:14, width:"100%", marginTop:20 }}
        />
      )}

      <button onClick={handleJoin}
        style={{
          marginTop:16,
          width:"100%",
          padding:18,
          borderRadius:14,
          background:"linear-gradient(135deg,#10b981,#059669)",
          color:"#fff",
          fontWeight:"bold"
        }}>
        {joined ? "Joined ✅" : "🔥 Join & Lock Price"}
      </button>

    </div>
  );
}