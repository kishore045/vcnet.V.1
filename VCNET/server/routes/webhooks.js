const express = require("express");
const { generateReply } = require("../services/openai");
const { sendText } = require("../services/evolution");

const router = express.Router();

router.post("/evolution", async (req, res, next) => {
  try {
    const event = req.body;
    const text = event?.data?.message?.conversation || event?.message?.text;
    const phone = event?.data?.key?.remoteJid?.replace("@s.whatsapp.net", "");
    const instanceName = event?.instance;

    if (text && phone && instanceName && process.env.OPENAI_API_KEY) {
      const reply = await generateReply({ message: text, faqContext: process.env.DEFAULT_FAQ_CONTEXT || "" });
      await sendText(instanceName, phone, reply);
    }

    res.json({ received: true });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
