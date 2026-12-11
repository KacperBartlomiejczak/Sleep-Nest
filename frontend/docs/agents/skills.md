# Skille: kiedy który się odpala

Skill to instrukcja dla agenta AI na konkretny rodzaj pracy. Leżą w dwóch miejscach z tą samą zawartością:

- `.agents/skills/` dla innych narzędzi (Codex, Cursor), zarządzane przez `skills-lock.json`,
- `.claude/skills/` dla Claude Code (to są **kopie**, nie skróty; patrz „Dlaczego kopie” na dole).

Claude sam odpala skill, gdy zadanie pasuje do jego opisu. Można też wywołać go ręcznie: `/nazwa-skilla`.

## Budowanie aplikacji

| Skill | Kiedy | Kto go używa |
|---|---|---|
| `vercel-react-native-skills` | Każdy kod React Native / Expo: komponenty, listy, animacje, moduły natywne, wydajność | code-implementor |

## Wygląd i odczucia (UI)

| Skill | Kiedy | Kto go używa |
|---|---|---|
| `better-interface` | Ocena całego ekranu lub ścieżki: dostępność, układ, teksty, kolory, ruch, w jednym raporcie | ui-taster (pierwszy) |
| `better-ui` | Powierzchnie i ikony: zaokrąglenia, cienie, wyrównanie optyczne | ui-taster |
| `better-typography` | Skala tekstu, odstępy, zawijanie, ucinanie | ui-taster |
| `better-motion` | Czy coś ma się animować i z jakimi wartościami (czas, krzywa) | ui-taster |
| `animate` | Budowa nowej animacji od zera, krok po kroku | ui-taster, implementor przy animacjach |
| `apple-design` | Gesty, sprężyny, arkusze (sheet), przeciąganie | ui-taster |
| `emil-design-eng` | Dopracowanie detali komponentu, „czy to jest przyjemne w użyciu” | ui-taster |
| `frontend-design` | Kierunek wizualny nowego ekranu, żeby nie wyglądał jak szablon | ui-taster, planner przy nowym ekranie |
| `mobile-native` | Żeby całość czuła się jak aplikacja, nie strona (stany dotyku, zaznaczenia) | ui-taster |

Część skilli UI jest pisana pod przeglądarkę (CSS). W React Native bierzemy z nich zasady, nie kod.

## Jakość i planowanie

| Skill | Kiedy | Kto go używa |
|---|---|---|
| `code-review` | Przegląd zmian od danego commita: zgodność z regułami repo i z planem | code-reviewer |
| `grilling`, `grill-me` | Gdy chcesz, żeby AI „przemaglowało” plan lub pomysł pytaniami, zanim zaczniemy | ręcznie (`/grilling`), przed plannerem |

## Bezpieczeństwo

Nie ma jeszcze skilla do skanowania podatności. `cve-skanner` ma checklistę wbudowaną w swoją instrukcję (npm audit, OWASP MASVS). Kandydat do dodania: [`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill). Przed dodaniem trzeba go przeczytać (TODO Kacper).

## Dlaczego kopie, a nie skróty (symlinki)

Wcześniej `.claude/skills/` zawierało skróty z pełną ścieżką do dysku jednej osoby (`C:/Users/...`). U innych osób w zespole i w Gicie na Windowsie takie skróty nie działają.

- **Wybrane: kopie.** Działa wszędzie. Ryzyko: po aktualizacji skilla w `.agents/` trzeba go skopiować ponownie, inaczej dwie wersje się rozjadą.
- **Alternatywa: skrót względny** (`../../.agents/skills/x`). Jedno źródło, ale Git na Windowsie domyślnie zapisuje skrót jako zwykły plik tekstowy, więc u części zespołu skill by zniknął.
- **Alternatywa: tylko `.claude/skills/`.** Najprościej, ale inne narzędzia AI by ich nie widziały.
