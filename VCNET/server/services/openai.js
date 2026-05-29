const OpenAI = require("openai");

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

async function generateReply({ message, faqContext = "", language = "Tamil and English" }) {
  if (!openai) {
    const error = new Error("OpenAI is not configured.");
    error.status = 503;
    throw error;
  }

  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `You are VCNet's business WhatsApp assistant. Reply concisely in ${language}. Use only the supplied FAQ context when possible.`
      },
      { role: "user", content: `FAQ context:\n${faqContext}\n\nCustomer message:\n${message}` }
    ]
  });

  return response.choices[0]?.message?.content || "Thanks for contacting us. Our team will reply shortly.";
}

module.exports = { generateReply };
