const express = require("express");
const { requireAuth, requireAdmin } = require("../middleware/auth");
const { requireSupabase } = require("../config/supabase");

const router = express.Router();
router.use(requireAuth, requireAdmin);

router.get("/users", async (req, res, next) => {
  try {
    const { data, error } = await requireSupabase().from("profiles").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    res.json({ users: data });
  } catch (error) {
    next(error);
  }
});

router.patch("/users/:id/status", async (req, res, next) => {
  try {
    const { data, error } = await requireSupabase().from("profiles").update({ status: req.body.status }).eq("id", req.params.id).select().single();
    if (error) throw error;
    res.json({ user: data });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
