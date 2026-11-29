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
- **Media supplied on 2026-11-28.** The user supplied ten photographs, a hero video and a copy revision and authorized their use. Responsive WebP derivatives and a muted MP4 are local assets; sources and hashes are in `docs/evidence/media/sources.json`. Originals remain untouched. Supply and permission to use do not establish that these depict the CT or Eduardo. Facility imagery is identified as illustrative; the team image has a neutral description and no name overlay. Do not claim documentary authenticity or invent credentials.
- **Testimonials removed by explicit authorization.** Fictional student quotes and their data/types have been removed. The unverified quote attributed to the founder was also removed; future testimonials require a real, approved source. The Wellhub badge and previously confirmed business facts remain.

## Product Principles

1. Every conversion path leads to a WhatsApp booking for the initial assessment — never add competing or diluting CTAs.
2. Protect the appointment-only, uncrowded positioning; avoid copy that reads like a high-volume commercial gym.
3. Keep the technical/scientific voice (biomechanics, periodization, individualized load) over generic motivational fitness language.
4. Preserve the distinction between supplied illustrative media and verified business facts; never add invented quotes or identify people in photographs without confirmation.
5. Keep content in pt-BR and consistent with the real, verified business facts in `CLIENT_INFO`.

## Accessibility & Inclusion

WCAG AA/AAA contrast, semantic HTML5 landmarks, `aria-expanded`/`aria-label` on interactive elements, and visible focus rings are already implemented (`docs/05-final-report.md`); preserve these standards in future work.

## R7 — mudança visual autorizada

As referências fornecidas em 2026-11-29 orientam o redesign das seções abaixo do hero. Parâmetros de avaliação e Informações práticas/FAQ saem da landing page por solicitação explícita; fatos operacionais seguem presentes no contato. As fotos existentes das seções mantidas continuam em uso. Imagens adicionais são placeholders ilustrativos Pexels locais, registrados em `docs/evidence/R7/media-sources.json`; não identificam clientes, profissionais ou instalações do CT. O rótulo de público Wellhub foi harmonizado para Gold, conforme o plano confirmado neste documento e o selo oficial.
