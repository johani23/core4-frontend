import axios from "axios";

const API =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

const apiClient = axios.create({
  baseURL: API,
  headers: {
    "Content-Type": "application/json",
  },
});

function handleError(error) {
  console.error("API Error:", error?.response || error.message);
  throw error?.response?.data || { message: "API request failed" };
}

export async function createRequest(payload) {
  try {
    const res = await apiClient.post("/market/request", payload);
    return res.data;
  } catch (error) {
    handleError(error);
  }
}

export async function getRequests() {
  try {
    const res = await apiClient.get("/market/requests");
    return res.data;
  } catch (error) {
    handleError(error);
  }
}

export async function createCampaignFromRequest(query) {
  try {
    const res = await apiClient.post(
      `/market/create-campaign-from-request/${encodeURIComponent(query)}`
    );
    return res.data;
  } catch (error) {
    handleError(error);
  }
}