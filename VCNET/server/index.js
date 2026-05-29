require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/auth");
const whatsappRoutes = require("./routes/whatsapp");
const messageRoutes = require("./routes/messages");
const automationRoutes = require("./routes/automation");
const contactRoutes = require("./routes/contacts");
const adminRoutes = require("./routes/admin");
const aiRoutes = require("./routes/ai");
const webhookRoutes = require("./routes/webhooks");

const app = express();
const port = process.env.PORT || 4000;

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000", credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit({ windowMs: 60 * 1000, limit: 120 }));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "vcnet-api", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/whatsapp", whatsappRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/automation", automationRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/webhooks", webhookRoutes);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ error: error.message || "Internal server error" });
});

app.listen(port, () => {
  console.log(`VCNet API running on http://localhost:${port}`);
});
