# AGENTS.md — Sleep Nest (Programowanie Zespołowe 2026/27, zespół 04)

Instructions for AI coding agents (Claude Code, Codex, Cursor, …) and humans working in this repo.

**Claude Code** reads [`CLAUDE.md`](CLAUDE.md), which imports this file and adds Claude-specific notes. Every part of the project has its own pair: `AGENTS.md` holds the instructions, `CLAUDE.md` imports it with `@AGENTS.md`. When you work inside a folder, read that folder's `AGENTS.md` too; it adds to this file and wins where they differ.

## Project

**Sleep Nest** is a smart mattress system built by team 04 (UMK WMiI, Programowanie Zespołowe 2026/27, supervisor: Szymon Derkowski, PayPo). The mattress watches sleep and safety at night, and the phone app shows the results and controls the mattress.

### What it does

| Feature | Where it happens |
|---|---|
| **Sleep quality** on the Home screen: score, time asleep, stages, verdict | mattress measures, backend computes, app shows |
| **Heart rate**: overnight average, usual range, live value | mattress measures, backend computes, app shows |
| **Sleep apnea check**: "possible breathing pauses", never a diagnosis | backend detects from the mattress signal |
| **Alarm**: wake-up vibration under the shoulders, smart wake in light sleep | stored in backend, rings from the mattress (works offline) |
| **Bedtime sounds**: rain, ocean waves, piano, pink noise; fade out when you fall asleep | **phase 2**: the mattress gets a speaker later; the app shows "Coming soon" until then |
| **Family alert**: no movement for 10/12/14 h → the phone asks "Are you OK?" → SMS to family | mattress detects and sends the SMS from its own SIM card (module planned) |

### The three parts

```
                     Wi-Fi                          REST + WebSocket + push
┌────────────────┐ ─────────▶ ┌───────────────┐ ◀───────────────────────▶ ┌─────────────────┐
│ Mattress       │            │ Backend       │                           │ Mobile app      │
│ ESP32-S3       │ ◀───────── │ FastAPI       │                           │ React Native    │
│ IOT/           │            │ backend/      │                           │ frontend/       │
└────────────────┘            └───────────────┘                           └─────────────────┘
   │     ▲                                                                       │
   │     └──────── Bluetooth (BLE): only for first setup, sends the Wi-Fi password ┘
   └── SIM card: SMS to family
```

1. **Mattress (`IOT/`)**: ESP32-S3 (Wi-Fi + Bluetooth), 60 GHz radar MR60BHA2 (heart rate, breathing, presence, movement), 4× FSR-406 pressure sensors, BME280 (temperature, humidity, air pressure), a buzzer and a vibration motor. A SIM module for SMS is planned; a speaker comes in phase 2. Sends sensor data to the backend over Wi-Fi every 5–10 s and gets commands back in the response.
2. **Backend (`backend/`)**: Python + FastAPI. Accounts, storage, sleep and health analysis, alarm and sound settings, commands for the mattress, push notifications.
3. **Mobile app (`frontend/`)**: React Native + Expo + TypeScript. Screens: Home, Alarm, Mattress, Profile.

**Pairing:** the app finds the mattress over Bluetooth, the user picks a home Wi-Fi network and types the password, the app sends it to the mattress over Bluetooth, and from then on the mattress talks to the backend over Wi-Fi only.

## Team

| Person | Role | Folder | Board tag |
|---|---|---|---|
| Kacper | Team lead, frontend (mobile app), website | `frontend/`, `www/` | `mobile` |
| Daniel | Frontend (mobile app), website | `frontend/`, `www/` | `mobile` |
| Mikołaj | Backend (FastAPI) | `backend/` | `backend` |
| Wiktor | Backend (FastAPI) | `backend/` | `backend` |
| Patryk | Hardware (mattress, ESP32) | `IOT/` | `materac` |

## Repo layout

```
AGENTS.md, CLAUDE.md   ← this file (whole project) and the Claude import
frontend/              ← mobile app (React Native + Expo)
  AGENTS.md, CLAUDE.md
  docs/frontend-contracts.md ← app ↔ backend API contract (source of truth until /openapi.json exists)
backend/               ← FastAPI backend
  AGENTS.md, CLAUDE.md
IOT/                   ← ESP32-S3 firmware for the mattress
  AGENTS.md, CLAUDE.md
  IOTcontracts.md      ← mattress ↔ backend contract (telemetry, commands, pairing)
www/                   ← team website, exact mirror of /data/www/pz2026/zesp04/www
  index.html, css/, img/, docs/
frontend/docs/design/  ← design system (Lunar Dawn): README, components, patterns, tokens.json/tokens.ts
logo/                  ← logo sources and exports (not deployed)
```

**App design:** screens and navigation come from the concept design canvas linked in [`frontend/AGENTS.md`](frontend/AGENTS.md). [`frontend/docs/design/`](frontend/docs/design/README.md) stays the source for colours, typography, spacing and tone.

## Rules for the whole repo

1. **Don't invent project facts.** If a detail is undecided (sensors, exact ESP32 model, thresholds, internal dates), write `TODO` and leave it for the team.
2. **Contracts change by PR.** App ↔ backend: `frontend/docs/frontend-contracts.md`, approved by `mobile` and `backend`. Mattress ↔ backend: `IOT/IOTcontracts.md`, approved by `materac` and `backend`.
3. **Health wording.** Breathing pauses, heart rate and sleep score are estimates from the mattress, never a diagnosis. The breathing card uses caution amber, never red. Red appears only on the family safety alert.
4. **No secrets in the repo.** No Wi-Fi passwords, API keys, `.env` files or SIM PINs.
5. **Agents never deploy** and never push to `main`.

## Website rules (`www/`)

Only `www/` gets deployed. Never put secrets, source files, `AGENTS.md` or `CLAUDE.md` in it, which is why the website rules live here and not in `www/`.

1. **Relative links only.** Every `href`/`src` inside `www/` is relative (`css/style.css`, `docs/api.html`, `../index.html`). Never `/…` root paths and never `https://aleks-2.mat.umk.pl/…`, because the site is moved to an archive after the course and absolute links would break.
2. **Plain HTML + CSS (+ JS only if really needed).** No frameworks, no bundler, no npm, no build step. The page must work when opened straight from disk (`file://`), so if JS is added, use classic `<script>` tags, not ES modules.
3. **Polish only.** All user-facing text is in Polish, with `<html lang="pl">`.
4. **Design tokens.** Colours, spacing, radii and fonts come from `var(--…)` in `css/tokens.css`, and you never hardcode hex values in `style.css`. If you change a value in `frontend/docs/design/tokens.ts`, update `tokens.css` in the same commit. Follow `frontend/docs/design/`: dark-first, automatic light theme through `prefers-color-scheme`, violet only for accents, no neon or glow, and enough contrast to meet WCAG AA.
5. **Accessibility.** Use semantic HTML (`header`, `main`, `section`, `footer`), alt text on images, colour never as the only cue, and respect `prefers-reduced-motion`.

### Checking a website change

There are no tests. Before a PR:

1. Open `www/index.html` in a browser, in both dark and light mode and at phone width (~375 px).
2. Grep for absolute links: `grep -rnE '(href|src)="(/|https?://aleks)' www/` should print nothing.
3. Make sure no hex colours were added to `www/css/style.css`.

## Who edits what

- **Kacper, Daniel:** `frontend/**`, `www/**`, `AGENTS.md`, `CLAUDE.md`.
- **Mikołaj, Wiktor:** `backend/**`, their pages in `www/docs/`.
- **Patryk:** `IOT/**`, his pages in `www/docs/`.
- Ask Kacper before changing `frontend/docs/design/` or the landing page.

## Git workflow

- Each person works on their own branch (for example `daniel/home-screen`, `wiktor/alarms-api`, `patryk/ble-setup`).
- Open a PR into `main`. **Kacper reviews and merges.**
- Keep commits small, with commit messages in Polish or English (be consistent within one PR).

## Deploy of the website (Kacper only, manual)

```sh
scp -r www/* <login>@aleks-2.mat.umk.pl:/data/www/pz2026/zesp04/www/
```

The live site is https://aleks-2.mat.umk.pl/pz2026/zesp04/ (reachable from the faculty network or VPN). Use that URL to check the deploy, but never put it in the code.

## Course schedule (official, 2026/27)

| Date | Milestone |
|---|---|
| 03.11.2026 | Organisational meeting, teams formed |
| 10.11.2026 | Contact with the supervisor |
| **11.12.2026** | **Work plan, schedule and per-person tasks published on the website** |
| 08.02.2027 | Semester report to the coordinator |
| 15–18.02.2027 | Semester assessment, meetings with the coordinator |
| 17.05.2027 | Supervisor decides on admission to the public presentation |
| 24.05.2027 | Work ends, full documentation on the website (`www/docs/`) |
| 24–25.05.2027 | Presentation rehearsals |
| 26.05.2027 | Public presentation |
