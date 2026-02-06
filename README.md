# RecruiterAI Landing Page

Conversion-focused landing page for **RecruiterAI** (AI-powered recruiting platform) built with **Next.js + TypeScript + Tailwind**.

## Run locally

```bash
cd client
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build

```bash
cd client
npm run build
npm run start
```

## What’s included (per assessment)

- Hero section with floating pain-point conversations
- 3 flowchart-style automation workflows (animated on scroll)
- Impact & Results metrics (bar-style visualization)
- “Post Once, Reach Everywhere” infinite scrolling platform slider (grayscale → color on hover)
- Testimonials (fictional but realistic)
- FAQ accordion
- Final CTA
- Light/Dark theme toggle using the official palette

## Deploy

### Vercel (recommended for Next.js)

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Set **Root Directory** to `client/`.
4. Build command: `npm run build` (default)
5. Output: handled by Next.js (default)

### Netlify

Netlify supports Next.js via its Next runtime.

1. New site from Git
2. Base directory: `client/`
3. Build command: `npm run build`
4. Publish directory: leave default (Netlify Next runtime)
