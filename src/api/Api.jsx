// ====================================================================
// 🌐 Core4.AI – API Layer (FINAL CLEAN v2)
// Commitment + Campaign + Offers
// ====================================================================

import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// =====================================================
// CAMPAIGN
// =====================================================

export async function getCampaign(campaignId) {
  const res = await API.get(`/campaign/${campaignId}`);
  return res.data;
}

export async function getRecentJoins(campaignId) {
  const res = await API.get(`/campaign/${campaignId}/recent-joins`);
  return res.data;
}

// 🆕 OFFERS (MERCHANT COMPETITION)
export async function getCampaignOffers(campaignId) {
  const res = await API.get(`/campaign/${campaignId}/offers`);
  return res.data;
}

// =====================================================
// COMMITMENT ENGINE
// =====================================================

export async function getOfferState(offerId) {
  const res = await API.get(`/commitment/offers/${offerId}/state`, {
    params: { mode: "COUNT" },
  });
  return res.data;
}

export async function commitToOffer(offerId, payload) {
  const res = await API.post(
    `/commitment/offers/${offerId}/commit`,
    payload
  );
  return res.data;
}

// =====================================================
// DEFAULT EXPORT
// =====================================================

export default API;