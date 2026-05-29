const express = require("express");
const { z } = require("zod");
const { requireAuth } = require("../middleware/auth");
const { createInstance, getQr } = require("../services/evolution");
const { requireSupabase } = require("../config/supabase");

const router = express.Router();
router.use(requireAuth);

router.post("/instances", async (req, res, next) => {
  try {
    const { instanceName } = z.object({ instanceName: z.string().min(3) }).parse(req.body);
    const created = await createInstance(instanceName);
    const supabase = requireSupabase();
    await supabase.from("whatsapp_instances").insert({ user_id: req.user.id, instance_name: instanceName, status: "pending_qr" });
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
});

router.get("/instances", async (req, res, next) => {
  try {
    const supabase = requireSupabase();
    const { data, error } = await supabase.from("whatsapp_instances").select("*").eq("user_id", req.user.id).order("created_at", { ascending: false });
    if (error) throw error;
    res.json({ instances: data });
  } catch (error) {
    next(error);
  }
});

router.get("/instances/:instanceName/qr", async (req, res, next) => {
  try {
    res.json(await getQr(req.params.instanceName));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
