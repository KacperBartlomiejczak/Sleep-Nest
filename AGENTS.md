# AGENTS.md — Sleep Nest (Programowanie Zespołowe 2026/27, zespół 04)

Instructions for AI coding agents (Claude Code, Codex, Cursor, …) and humans working in this repo.

## Project

**Sleep Nest** is a smart mattress system built by team 04 (UMK WMiI, Programowanie Zespołowe 2026/27, supervisor: Szymon Derkowski, PayPo). It has three parts:

1. **Materac (hardware):** the mattress with sensors, which sends data to the backend.
2. **Backend:** receives, stores and processes the data.
3. **Aplikacja mobilna:** Sleep Nest app (React Native + Expo, see `DESIGN.md`).

This repo currently holds the **team website**: a landing page with the project, the team and the schedule.

## Team

| Person | Role | Board tag |
|---|---|---|
| Kacper | Team lead, mobile app | `mobile` |
| Daniel | Mobile app | `mobile` |
| Mikołaj | Backend | `backend` |
| Wiktor | Backend | `backend` |
| Patryk | Hardware (mattress) | `materac` |

## Repo layout

```
www/                 ← exact mirror of the server dir /data/www/pz2026/zesp04/www
  index.html         ← the whole landing page (Polish only)
  css/tokens.css     ← CSS custom properties copied from tokens.ts
  css/style.css      ← page styles; uses only var(--…) from tokens.css
  img/               ← logo + favicons copied from logo/final/
  docs/              ← (future) project documentation subpages
DESIGN.md            ← design system (Lunar Dawn), source of truth for look & feel
tokens.ts            ← design tokens, source of truth for values
logo/                ← logo sources and exports (not deployed)
```

Only `www/` gets deployed. Never put secrets or source files in it.

## Hard rules

1. **Relative links only.** Every `href`/`src` inside `www/` is relative (`css/style.css`, `docs/api.html`, `../index.html`). Never `/…` root paths and never `https://aleks-2.mat.umk.pl/…`, because the site is moved to an archive after the course and absolute links would break.
2. **Plain HTML + CSS (+ JS only if really needed).** No frameworks, no bundler, no npm, no build step. The page must work when opened straight from disk (`file://`), so if JS is added, use classic `<script>` tags, not ES modules.
3. **Polish only.** All user-facing text is in Polish, with `<html lang="pl">`.
4. **Design tokens.** Colours, spacing, radii and fonts come from `var(--…)` in `css/tokens.css`, and you never hardcode hex values in `style.css`. If you change a value in `tokens.ts`, update `tokens.css` in the same commit. Follow `DESIGN.md`: dark-first, automatic light theme through `prefers-color-scheme`, violet only for accents, no neon or glow, and enough contrast to meet WCAG AA.
5. **Accessibility.** Use semantic HTML (`header`, `main`, `section`, `footer`), alt text on images, colour never as the only cue, and respect `prefers-reduced-motion`.
6. **Don't invent project facts.** If a detail is undecided (sensors, microcontroller, backend stack, internal dates), write `TODO` in the text and leave it for the team.
7. **Agents never deploy** and never push to `main`.

## Who edits what

- **Kacper, Daniel:** the whole website (`www/**`), `AGENTS.md`, `CLAUDE.md`.
- **Mikołaj, Wiktor, Patryk:** their own pages in `www/docs/` later; ask Kacper or Daniel for changes to the landing page.
- Ask Kacper before changing `DESIGN.md` or `tokens.ts`.

## Git workflow

- Each person works on their own branch (for example `daniel/zespol-section`, `patryk/docs-hardware`).
- Open a PR into `main`. **Kacper reviews and merges.**
- Keep commits small, with commit messages in Polish or English (be consistent within one PR).

## Deploy (Kacper only, manual)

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

## Checking your change

There are no tests. Before a PR:

1. Open `www/index.html` in a browser, in both dark and light mode and at phone width (~375 px).
2. Grep for absolute links: `grep -rnE '(href|src)="(/|https?://aleks)' www/` should print nothing.
3. Make sure no hex colours were added to `www/css/style.css`.
