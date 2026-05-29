const { sendMedia, sendText } = require("./evolution");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function normalizeNumbers(numbers) {
  const cleaned = numbers.map((number) => String(number).replace(/[^\d+]/g, "")).filter((number) => number.length >= 8);
  return [...new Set(cleaned)];
}

async function sendBlast({ instanceName, numbers, message, delayMs, mediaUrl, mediaType }) {
  const uniqueNumbers = normalizeNumbers(numbers);
  const results = [];

  for (const phone of uniqueNumbers) {
    try {
      const sent = mediaUrl ? await sendMedia(instanceName, phone, mediaUrl, message, mediaType) : await sendText(instanceName, phone, message);
      results.push({ phone, status: "delivered", providerId: sent?.key?.id || sent?.id || null });
    } catch (error) {
      results.push({ phone, status: "failed", error: error.message });
    }

    await delay(Math.max(Number(delayMs) || Number(process.env.DEFAULT_BLAST_DELAY_MS) || 1500, 500));
  }

  return {
    total: uniqueNumbers.length,
    sent: results.filter((item) => item.status === "delivered").length,
    failed: results.filter((item) => item.status === "failed").length,
    results
  };
}

module.exports = { normalizeNumbers, sendBlast };
