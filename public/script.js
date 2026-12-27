const navButtons = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const pageTitle = document.getElementById("pageTitle");
const titles = { overview:"Overview", connection:"WhatsApp Connect", settings:"Bot Settings", api:"API Center", support:"Support" };

function showView(name) {
  views.forEach(view => view.classList.toggle("active", view.id === name));
  navButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.view === name));
  pageTitle.textContent = titles[name] || "Overview";
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
navButtons.forEach(btn => btn.addEventListener("click", () => showView(btn.dataset.view)));
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => showView(btn.dataset.go)));
document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("themeBtn").addEventListener("click", () => document.body.classList.toggle("light"));

async function checkServer() {
  try {
    const response = await fetch("/api/health");
    const data = await response.json();
    document.getElementById("serverStatus").textContent = data.ok ? "Server online" : "Server issue";
    document.getElementById("apiHealth").textContent = data.ok ? "Online" : "Offline";
    document.getElementById("apiHealth").className = data.ok ? "good" : "muted";
  } catch {
    document.getElementById("serverStatus").textContent = "Server unavailable";
    document.getElementById("apiHealth").textContent = "Unavailable";
  }
}
checkServer();

async function whatsappStatus() {
  try {
    const response = await fetch("/api/whatsapp/status");
    const data = await response.json();
    document.getElementById("waStat").textContent = data.connected ? "Connected" : "Not connected";
  } catch { document.getElementById("waStat").textContent = "Unavailable"; }
}
whatsappStatus();

document.getElementById("pairBtn").addEventListener("click", () => {
  const number = document.getElementById("phoneNumber").value.trim();
  const result = document.getElementById("pairResult");
  if (!/^[0-9]{8,15}$/.test(number)) {
    result.textContent = "Enter a valid phone number with country code, numbers only.";
    return;
  }
  result.textContent = "Pairing is not active yet. The secure WhatsApp service must be installed first.";
});
document.getElementById("qrBtn").addEventListener("click", () => {
  document.getElementById("qrResult").textContent = "QR service is not configured yet.";
});
document.getElementById("saveSettings").addEventListener("click", () => {
  const name = document.getElementById("botName").value.trim();
  const prefix = document.getElementById("prefix").value.trim();
  if (!name || !prefix) {
    document.getElementById("saveMessage").textContent = "Please fill in both fields.";
    return;
  }
  document.getElementById("saveMessage").textContent = "Preview preferences saved in this page.";
});