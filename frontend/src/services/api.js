import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

function errorMessage(error, fallback) {
  return error.response?.data?.detail || fallback;
}

export async function uploadContacts(file) {
  const formData = new FormData();
  formData.append("file", file);
  try {
    const { data } = await api.post("/contacts/upload", formData);
    return data;
  } catch (error) {
    throw new Error(errorMessage(error, "Failed to upload contacts"));
  }
}

export async function generateMessage(context, tone) {
  try {
    const { data } = await api.post("/generate-message", { context, tone });
    return data.message;
  } catch (error) {
    throw new Error(errorMessage(error, "Failed to generate message"));
  }
}

export async function previewMessage(message, phone) {
  try {
    const { data } = await api.post("/message/preview", { message, phone });
    return data;
  } catch (error) {
    throw new Error(errorMessage(error, "Failed to preview message"));
  }
}

export async function startCampaign(message) {
  try {
    const { data } = await api.post("/campaign/start", { message });
    return data.campaign_id;
  } catch (error) {
    throw new Error(errorMessage(error, "Failed to start campaign"));
  }
}

export async function getCampaignStatus(campaignId) {
  try {
    const { data } = await api.get(`/campaign/${campaignId}/status`);
    return data;
  } catch (error) {
    throw new Error(errorMessage(error, "Failed to fetch campaign status"));
  }
}

export async function retryCampaign(campaignId) {
  try {
    const { data } = await api.post(`/campaign/${campaignId}/retry`);
    return data;
  } catch (error) {
    throw new Error(errorMessage(error, "Failed to retry campaign"));
  }
}

export function failureReportUrl(campaignId) {
  return `http://127.0.0.1:8000/api/campaign/${campaignId}/failures.csv`;
}

export default api;
