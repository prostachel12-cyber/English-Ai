# English AI — Telegram Mini App starter

A beginner-friendly Telegram Mini App starter with CEFR levels (A1–C2), sample lessons, vocabulary, progress storage, and an AI tutor endpoint.

## Run locally
1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your `OPENAI_API_KEY` to `.env` to enable the AI tutor. Keep secrets on the server; never put them in frontend files or share them in chat.
5. Run `npm start` and open `http://localhost:3000`.

## Deploy
Deploy this Node.js project to a hosting provider that supports Node.js and provides an HTTPS URL. Set environment variables in the host dashboard (`BOT_TOKEN`, `OPENAI_API_KEY`). Do not commit `.env`.
After deployment, set the Telegram bot's Menu Button URL to the HTTPS address provided by the host.

## Telegram
The page loads Telegram Web App SDK and calls `ready()` / `expand()`. Configure the Mini App URL only after deployment.
