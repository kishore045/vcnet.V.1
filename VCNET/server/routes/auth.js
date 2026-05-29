const express = require("express");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const { requireSupabase } = require("../config/supabase");

const router = express.Router();

router.post("/login", async (req, res, next) => {
  try {
    const body = z.object({ email: z.string().email(), password: z.string().min(6) }).parse(req.body);
    const supabase = requireSupabase();
    const { data, error } = await supabase.auth.signInWithPassword(body);

    if (error) return res.status(401).json({ error: error.message });

    const token = jwt.sign(
      { id: data.user.id, email: data.user.email, role: data.user.user_metadata?.role || "user" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, user: data.user });
  } catch (error) {
    next(error);
  }
});

router.post("/register", async (req, res, next) => {
  try {
    const body = z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(2) }).parse(req.body);
    const supabase = requireSupabase();
    const { data, error } = await supabase.auth.admin.createUser({
      email: body.email,
      password: body.password,
      email_confirm: true,
      user_metadata: { name: body.name, role: "user" }
    });

    if (error) return res.status(400).json({ error: error.message });

    await supabase.from("profiles").insert({ id: data.user.id, email: body.email, name: body.name });
    res.status(201).json({ user: data.user });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
