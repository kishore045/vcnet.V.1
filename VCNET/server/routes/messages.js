const express = require("express");
const multer = require("multer");
const { parse } = require("csv-parse/sync");
const { z } = require("zod");
const { requireAuth } = require("../middleware/auth");
const { normalizeNumbers, sendBlast } = require("../services/blastQueue");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 2 * 1024 * 1024 } });

router.use(requireAuth);

router.post("/quick-blast", async (req, res, next) => {
  try {
    const payload = z
      .object({
        instanceName: z.string().default("default"),
        numbers: z.array(z.string()).min(1),
        message: z.string().min(1),
        delayMs: z.number().min(500).max(60000).default(1500),
        mediaUrl: z.string().url().optional(),
        mediaType: z.enum(["image", "video", "document"]).optional()
      })
      .parse(req.body);

    const result = await sendBlast(payload);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.post("/parse-csv", upload.single("file"), (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: "CSV file is required" });
    const rows = parse(req.file.buffer, { columns: true, skip_empty_lines: true });
    const numbers = normalizeNumbers(rows.map((row) => row.phone || row.number || row.mobile));
    res.json({ numbers, duplicatesRemoved: rows.length - numbers.length });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
