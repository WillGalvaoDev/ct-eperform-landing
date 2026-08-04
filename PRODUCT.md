# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: athletes and demanding adults in Campinas, SP — footballers/soccer players, runners, combat-sport athletes, and serious fitness practitioners — seeking science-backed, individualized strength & conditioning with injury prevention, and preferring a small, appointment-only environment over crowded commercial gyms. Secondary: people in physical rehabilitation or joint/injury prevention who need supervised, controlled-load training. Also served: Wellhub (Gympass) Gold-tier members who value personalized attention and a differentiated facility.

## Product Purpose

Landing page for CT E Perform (Centro de Treinamento E Perform / CT Eduardo Junior), a boutique strength-and-conditioning and sports-performance training center in Campinas, SP, led by coach Eduardo Junior. Its job is to convert qualified visitors into a booked initial physical assessment via WhatsApp. Success = WhatsApp bookings for the "Avaliação Física Inicial."

## Positioning

Distinguishes itself from crowded commercial gyms through rigorous applied biomechanics (movement assessment, load/asymmetry testing), individualized periodization (no generic training sheets), an appointment-only model that avoids overcrowding, direct coaching from Eduardo Junior, and official Wellhub Gold partner status.

## Operating Context

- Located at Rua Ernesto Alves Filho, 65, Jardim Campos Elíseos, Campinas - SP, CEP 13060-057.
- Open Monday–Friday, 06:00–12:00 and 17:00–20:00; closed weekends (exclusive by-appointment only).
- Primary contact and booking happens over WhatsApp: (19) 99597-1292.
- Instagram: @ct.eperform.
- Official Wellhub (Gympass) Gold partner — members check in on the platform but still book their session slot via WhatsApp.
- Services offered: Strength & Conditioning, Football/Soccer Functional Training, Functional Conditioning, Biomechanical Assessment & Movement Analysis, Injury Rehabilitation & Prevention.
- Methodology follows 4 pillars: Biomechanical Assessment → Individualized Periodization → Scientifically-driven Training → Recovery & Prevention.

## Capabilities and Constraints

- Single-page marketing/landing site (React + Vite + TypeScript + Tailwind), no backend and no in-app booking system — all conversion hands off to WhatsApp.
- Portuguese (pt-BR) copy throughout; voice is professional, technical-but-accessible, movement-science vocabulary (biomechanics, individuality, sustainable performance), explicitly avoiding generic gym clichés ("destrua seus limites", "sem dor sem ganho").
- Keep content in pt-BR unless the user says otherwise.

## Brand Commitments

- Name: CT E Perform / Centro de Treinamento E Perform / CT Eduardo Junior.
- Slogan: "Treinamento Inteligente. Resultados de Alta Performance."
- Founder & Head Coach: Eduardo Junior.
- Official Wellhub Gold Partner badge (`public/images/wellhub-gold-badge.svg`) is a real, must-preserve asset.

## Evidence on Hand

Real and verified (`src/data/mockData.ts` `CLIENT_INFO`, `docs/01`–`03`): business name, address, phone/WhatsApp, hours, Instagram handle, service list, methodology pillars, Wellhub Gold partnership, founder identity. Confirmed with the user as a real client, not a demo project — treat these facts as binding.

Confirmed gaps that future work must not paper over:
- **Photography is placeholder.** Every image currently in the site (Hero, Services, Team) is generic Unsplash stock, not real CT E Perform facility/coach/athlete photography. `docs/02-content-inventory.md` describes specific real assets (e.g. `/images/hero-ct-eperform.webp`, `coach-eduardo-junior.webp`) that do not exist in `public/images` — only `wellhub-gold-badge.svg` is real. Do not present stock photos as authentic CT E Perform imagery, and do not invent more fake asset paths; real photography is expected eventually but is not on hand yet.
- **Testimonials are placeholder.** The three student/athlete quotes in `src/data/mockData.ts` (Gabriel Mendonça, Mariana Alencar, Lucas Silveira) are authored placeholder copy, not collected real reviews, despite being displayed under a "PROVA SOCIAL REAL" (real social proof) heading. They must be replaced with real testimonials before launch, and future work must not add more invented quotes.

## Product Principles

1. Every conversion path leads to a WhatsApp booking for the initial assessment — never add competing or diluting CTAs.
2. Protect the appointment-only, uncrowded positioning; avoid copy that reads like a high-volume commercial gym.
3. Keep the technical/scientific voice (biomechanics, periodization, individualized load) over generic motivational fitness language.
4. Treat current stock photography and testimonials as known placeholders, not finished assets — surface the gap rather than quietly extending it with more invented content.
5. Keep content in pt-BR and consistent with the real, verified business facts in `CLIENT_INFO`.

## Accessibility & Inclusion

WCAG AA/AAA contrast, semantic HTML5 landmarks, `aria-expanded`/`aria-label` on interactive elements, and visible focus rings are already implemented (`docs/05-final-report.md`); preserve these standards in future work.
