# CYBER PANDA MD V10

**Developed by Sachith Chandra**

A mobile-responsive WhatsApp bot management dashboard starter built with Node.js, Express, HTML, CSS and JavaScript.

## Included
- Dark neon dashboard UI
- Responsive mobile navigation
- Overview, WhatsApp Connect, Bot Settings, API Center and Support screens
- Express backend and health endpoint
- WhatsApp pairing/QR interface placeholders

## Important status
This is a **starter platform**, not a fully working WhatsApp bot yet. Pairing code and QR generation are not connected to WhatsApp in this version. Authentication, multi-user access, database storage, secure per-user WhatsApp sessions, rate limiting and admin permissions must be implemented and tested before production.

Do not upload WhatsApp credentials, QR codes, pairing codes, `.env` files or session folders to GitHub.

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Deploy on Render
1. Push this repository to GitHub.
2. In Render, create a **Web Service** and connect the repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. Select a plan available to your account.

Free hosting has limits and may sleep when idle. Local filesystem data on ephemeral instances may be lost on restart/redeploy. Do not rely on this starter for persistent WhatsApp sessions.

## Environment
The server uses `process.env.PORT` when provided by the hosting platform.
