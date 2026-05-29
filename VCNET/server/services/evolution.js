const axios = require("axios");

const client = axios.create({
  baseURL: process.env.EVOLUTION_API_URL,
  timeout: 30000,
  headers: {
    apikey: process.env.EVOLUTION_API_KEY
  }
});

function ensureEvolution() {
  if (!process.env.EVOLUTION_API_URL || !process.env.EVOLUTION_API_KEY) {
    const error = new Error("Evolution API is not configured.");
    error.status = 503;
    throw error;
  }
}

async function createInstance(instanceName) {
  ensureEvolution();
  const { data } = await client.post("/instance/create", { instanceName, qrcode: true });
  return data;
}

async function getQr(instanceName) {
  ensureEvolution();
  const { data } = await client.get(`/instance/connect/${instanceName}`);
  return data;
}

async function sendText(instanceName, phone, text) {
  ensureEvolution();
  const { data } = await client.post(`/message/sendText/${instanceName}`, {
    number: phone,
    text
  });
  return data;
}

async function sendMedia(instanceName, phone, mediaUrl, caption, mediaType = "image") {
  ensureEvolution();
  const { data } = await client.post(`/message/sendMedia/${instanceName}`, {
    number: phone,
    mediatype: mediaType,
    media: mediaUrl,
    caption
  });
  return data;
}

module.exports = { createInstance, getQr, sendText, sendMedia };
