# Task: Automatyczne testy przy PR
Status: approved (Kacper w czacie: „Dodaj automatyczne odpalanie testow przy pr”)

## Understanding & assumptions
Przy każdym PR, który zmienia `frontend/`, GitHub ma sam sprawdzić aplikację: testy, lint i typy. Wynik widać w PR jako zielony lub czerwony znaczek.

## Approach
GitHub Actions, jeden plik `.github/workflows/frontend.yml`: `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm test`. Uruchamia się tylko, gdy PR zmienia `frontend/**`. · Rejected: osobny serwis CI (np. CircleCI) — dodatkowe konto i konfiguracja, a GitHub Actions jest darmowe dla publicznych repo i wbudowane.
Ryzyko: `expo-doctor` pominięty, bo sprawdza sieć i bywa niestabilny w CI.

## Data structures (Zod)
Brak.

## Tests
Bez nowych testów; sprawdzeniem jest przebieg workflow na PR #1.

## Files
- `.github/workflows/frontend.yml`

## Skills
- none

## Steps
- [x] 1. [frontend] workflow — skill: none — tests first: n/a — verify: przebieg zielony na PR #1

## Progress log
- 2026-12-11: workflow dodany.

## Risks & open questions
- Wersja Node w CI: aktualne LTS; lokalnie jest Node 26.
