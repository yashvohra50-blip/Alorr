# ELORA — Next.js foundation

This repository now includes a Next.js App Router frontend for Vercel.

## Stack
- Next.js + React + TypeScript
- Three.js (bundled as a dependency and mounted through `app/CabinetScene.tsx`)
- Clerk authentication and Razorpay payments are reserved for the point when account and checkout flows are implemented.
- Vercel deployment target

## Local development
```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy
Import this GitHub repository into Vercel. Vercel should detect Next.js automatically; use the repository root as the project root and the default build command.

The original static GitHub Pages files are retained while the Next.js frontend is introduced, so the existing published GitHub Pages site remains separate from the new Vercel deployment.
