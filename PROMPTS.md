# Development Prompts & Iterations

This document records the key prompts, design decisions, and iterations used to build **Project Monsoon Shield**.

## 1. Initial Architecture & Visual Direction
- **Goal:** Build a polished, responsive civic-tech hackathon prototype for Jabalpur monsoon preparedness inspired by JanSahayak's visual language (deep navy storytelling sections, clean dashboard surfaces, violet/cyan accents, and accessible risk badges).
- **Decision:** Chose Vite + React + TypeScript with CSS custom properties for zero-runtime-overhead theming, clean RTL support for Urdu, and a custom SVG-based interactive map requiring no paid map APIs or keys.

## 2. Multilingual & RTL Support
- **Prompting Focus:** Translate the entire interface—not just navigation—into English, Hindi (`हिंदी`), Marathi (`मराठी`), and Urdu (`اردو`), with automatic `dir="rtl"` switching for Urdu.
- **Iteration:** Structured all UI strings and sample hotspot explanations in `src/data/translations.ts` and `src/data/hotspots.ts` with English fallback.

## 3. Simulated Data & Safety Transparency
- **Prompting Focus:** Ensure all risk scores, rainfall scenarios, assistant responses, and community reports are clearly labeled as simulated, with no invented emergency phone numbers or municipal claims.
- **Iteration:** Added explicit demo banners (`SIMULATED DEMO DATA — NOT A LIVE FORECAST`), illustrative-only disclaimers, `Add verified local contact` placeholders, and local-only `localStorage` persistence for demo reports.
