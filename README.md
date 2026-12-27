# Sujithkumar P — Full Stack Developer Portfolio

Interactive developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Three.js**, **GSAP (ScrollTrigger)**, and **Lenis** smooth scrolling.

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **3D & Motion:** Three.js, GSAP ScrollTrigger, Lenis
- **Styling:** CSS Modules with responsive design & `prefers-reduced-motion` support
- **Content:** Static & SSG routes for portfolio sections and project case studies (`LEXIAI`, `AI Monk`)

## Local Development

Install dependencies (Node.js 22 or 24 LTS recommended):

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

## Editing Content

- **Projects & Case Studies:** `content/projects.ts`
- **Experience, Journey, Tech Stack, Certifications:** `content/experience.ts`, `content/journey.ts`, `content/stack.ts`, `content/certifications.ts`
- **Copy & Site Metadata:** `lib/i18n.tsx`, `lib/site.ts`, `app/layout.tsx`, `app/page.tsx`
- **Assets:** `public/images/portrait.png` and `public/resume.pdf`

## Deploy on Vercel

1. Push this repository to GitHub (`main` branch).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. In **Project Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to your production URL (for example, `https://your-portfolio.vercel.app`).
4. Deploy — Vercel automatically runs `npm run build` and serves the generated static/SSG routes.
