# Portfolio

A retro CRT-TV developer portfolio built with React, TypeScript, and GSAP — inspired by the boot-screen aesthetic of shader.se.

## Stack
- Vite + React + TypeScript
- GSAP (+ ScrollTrigger, TextPlugin) — the boot-sequence typewriter/progress-bar timeline and scroll-driven reveal animations
- CSS/SVG-driven CRT effects (scanlines, grain, vignette, chromatic aberration, screen curvature) — no WebGL, so all hero content stays real, accessible DOM

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Make it yours

Almost everything you'll want to change lives in **one file**:

```
src/data/content.ts
```

Edit your name, role, tagline, email, social links, about copy, projects, and skills there — no other file needs to change for content updates.

To change colors or fonts, edit the tokens at the top of `src/index.css` (`--ink`, `--bone`, `--amber`, `--crt-screen`, `--font-display`, `--font-mono`, `--font-terminal`).

The CRT TV hero lives in `src/components/CRTTv.tsx` (boot sequence, screen effects) if you want to tweak the boot text, timing, or tilt effect.

## Deploying

This is a static Vite build — works on Vercel, Netlify, GitHub Pages, or any static host. Just point it at `npm run build`, output directory `dist`.
