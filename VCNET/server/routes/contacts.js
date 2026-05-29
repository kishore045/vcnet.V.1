const express = require("express");
const { z } = require("zod");
const { requireAuth } = require("../middleware/auth");
const { requireSupabase } = require("../config/supabase");

const router = express.Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const query = requireSupabase().from("contacts").select("*").eq("user_id", req.user.id);
    const { data, error } = await query.order("created_at", { ascending: false });
    if (error) throw error;
    res.json({ contacts: data });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const body = z.object({ name: z.string().optional(), phone: z.string().min(8), tags: z.array(z.string()).default([]) }).parse(req.body);
    const { data, error } = await requireSupabase().from("contacts").insert({ ...body, user_id: req.user.id }).select().single();
    if (error) throw error;
    res.status(201).json({ contact: data });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
