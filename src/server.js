const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    name: "CYBER PANDA MD V10",
    status: "online",
    message: "Platform server is running"
  });
});

// WhatsApp pairing is intentionally not enabled in this starter.
// Add a secure, per-user Baileys session service before accepting real credentials.
app.get("/api/whatsapp/status", (_req, res) => {
  res.json({
    connected: false,
    mode: "not-configured",
    message: "WhatsApp connection service has not been configured yet."
  });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`CYBER PANDA MD V10 running on port ${PORT}`);
});