import axios from "axios";

// =====================================================
// Base API (ENV SAFE)
// =====================================================

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

// =====================================================
// Axios Instance
// =====================================================

const apiClient = axios.create({
  baseURL: API,
  headers: {
    "Content-Type": "application/json",
  },
});

// =====================================================
// Helper (Error Handling)
// =====================================================

function handleError(error) {
  console.error("API Error:", error?.response || error.message);
  throw error?.response?.data || { message: "API request failed" };
}

// =====================================================
// Get all campaigns (Markets Feed)
// =====================================================

export async function getCampaigns() {
  try {
    const res = await apiClient.get("/campaign");
    return res.data;
  } catch (error) {
    handleError(error);
  }
}

// =====================================================
// Get single campaign
// =====================================================

export async function getCampaign(campaignId) {
  try {
    const res = await apiClient.get(`/campaign/${campaignId}`);
    return res.data;
  } catch (error) {
    handleError(error);
  }
}

// =====================================================
// Join campaign
// =====================================================

export async function joinCampaign(campaignId, payload) {
  try {
    const res = await apiClient.post(
      `/campaign/${campaignId}/join`,
      payload
    );
    return res.data;
  } catch (error) {
    handleError(error);
  }
}

// =====================================================
// Momentum
// =====================================================

export async function getMomentum(campaignId) {
  try {
    const res = await apiClient.get(
      `/campaign/${campaignId}/momentum`
    );
    return res.data;
  } catch (error) {
    handleError(error);
  }
}

// =====================================================
// Recent joins
// =====================================================

export async function getRecentJoins(campaignId) {
  try {
    const res = await apiClient.get(
      `/campaign/${campaignId}/recent-joins`
    );
    return res.data;
  } catch (error) {
    handleError(error);
  }
}

// =====================================================
// Referral tracking
// =====================================================

export async function getReferral(campaignId, refCode) {
  try {
    const res = await apiClient.get(
      `/campaign/${campaignId}/referrals/${refCode}`
    );
    return res.data;
  } catch (error) {
    handleError(error);
  }
}