const express = require("express");
const { z } = require("zod");
const { requireAuth } = require("../middleware/auth");
const { requireSupabase } = require("../config/supabase");

const router = express.Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const { data, error } = await requireSupabase().from("automation_rules").select("*").eq("user_id", req.user.id);
    if (error) throw error;
    res.json({ rules: data });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const body = z
      .object({
        type: z.enum(["auto_reply", "welcome", "away", "keyword", "scheduled"]),
        keyword: z.string().optional(),
        response: z.string().min(1),
        enabled: z.boolean().default(true),
        schedule_at: z.string().optional()
      })
      .parse(req.body);
    const { data, error } = await requireSupabase().from("automation_rules").insert({ ...body, user_id: req.user.id }).select().single();
    if (error) throw error;
    res.status(201).json({ rule: data });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
