const express = require("express");
const { z } = require("zod");
const { requireAuth } = require("../middleware/auth");
const { generateReply } = require("../services/openai");

const router = express.Router();
router.use(requireAuth);

router.post("/reply", async (req, res, next) => {
  try {
    const body = z.object({ message: z.string().min(1), faqContext: z.string().default(""), language: z.string().default("Tamil and English") }).parse(req.body);
    const reply = await generateReply(body);
    res.json({ reply });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
