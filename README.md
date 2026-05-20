# MAFIA — Dark Room Chat

A realtime anonymous chat app with Mafia game aesthetics.

## Stack
- **Frontend**: Next.js 14 + Tailwind CSS
- **Backend**: Node.js + Express + Socket.io

## Setup & Run

### 1. Backend
```bash
cd server
npm install
node index.js
# Runs on http://localhost:3001
```

### 2. Frontend
```bash
cd client
npm install
# Copy env example
cp .env.local.example .env.local
npm run dev
# Runs on http://localhost:3000
```

## How it works
1. Open the app in multiple browser tabs/devices
2. Each user picks a role: **Mafia** or **Civilian**
3. Click **Enter Room** to join the shared live chat
4. All Mafia messages show as "Mafia", all Civilian messages show as "Civilian"
5. Click **Exit** to leave and return to the lobby

## Deployment
- Deploy the `server/` to any Node.js host (Railway, Render, Fly.io)
- Deploy the `client/` to Vercel
- Set `NEXT_PUBLIC_SERVER_URL` to your server's public URL
