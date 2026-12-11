# Subagenci

Subagent to osobny „pracownik” AI z własną instrukcją, modelem i skillami. Główna rozmowa z Claude (**orkiestrator**) przydziela im zadania i zbiera wyniki. Definicje leżą w `.claude/agents/`.

## Jak to działa razem

```
Ty ──▶ orkiestrator ──▶ planner ──▶ plan w fale (prompts/<feature>/plan-<n>.md)
                          │
                          ├─ ⏸ czeka na Twoją akceptację (Status: approved)
                          │
                          ├─ fala 1 ──▶ code-implementor × kilka naraz
                          ├─ fala 2 ──▶ code-implementor × kilka naraz
                          │
                          ├─▶ code-reviewer  ── ZALICZONE / NIEZALICZONE (zgodność z planem)
                          ├─▶ ui-taster      ── ZALICZONE / NIEZALICZONE (zgodność z design systemem)
                          └─▶ cve-skanner    ── lista podatności (przed wydaniem, po nowej bibliotece)
```

**Fala** to grupa kroków, które nie zależą od siebie i nie ruszają tych samych plików, więc kilku implementorów może pracować jednocześnie bez nadpisywania sobie pracy.

## Agenci

| Agent | Model | Wysiłek | Skille | Co robi | Czego nie robi |
|---|---|---|---|---|---|
| `planner` | Opus 5.5 | medium, high dla złożonych zadań | brak | Pisze plan w `prompts/<feature>/plan-<n>.md` (fix: `fix.md`), dzieli go na fale, z testami do każdego kroku, i czeka na akceptację, opisuje decyzje, alternatywy i ryzyka | Nie pisze kodu aplikacji |
| `code-implementor` | Opus 5.5 | low | `vercel-react-native-skills` | Wykonuje krok zaakceptowanego planu: najpierw testy na czerwono, potem kod; kilku naraz w jednej fali | Nie wychodzi poza pliki swojego kroku |
| `code-reviewer` | Haiku 5.5 | domyślny | `code-review` | Uruchamia `tsc`, testy i `expo-doctor`, sprawdza TDD, zgodność z planem i regułami | Nie poprawia kodu |
| `ui-taster` | Haiku 5.5 | high | 9 skilli UI (patrz `skills.md`) | Sprawdza ekran w 3 trybach względem `docs/design/`, daje werdykt | Nie poprawia kodu |
| `cve-skanner` | Opus 5.5 | low | brak (checklista w instrukcji) | Myśli jak atakujący: znane podatności w bibliotekach, OWASP MASVS, dane zdrowotne | Nie atakuje niczego poza repo, nie zmienia kodu |

Wszyscy raportują po polsku i prostym językiem: co zrobili, dlaczego tak, jakie były inne drogi i jakie ryzyko niesie każda z nich.

Wysiłek plannera: w pliku jest `medium`. Dla złożonego zadania (nowy ekran, Bluetooth, warstwa API) orkiestrator uruchamia go z wysiłkiem `high`.

## Dlaczego taki podział modeli

- **Opus do planowania, pisania kodu i bezpieczeństwa.** Tu błąd kosztuje najwięcej: zły plan psuje wszystkie kroki, a przeoczona luka trafia do użytkowników. Niski wysiłek u implementora, bo plan już podjął trudne decyzje, a on tylko je wykonuje.
- **Haiku do sprawdzania.** Sprawdzanie według listy jest prostsze niż tworzenie, a Haiku jest szybszy i tańszy, więc można go odpalać po każdej fali.
- **Alternatywa: wszędzie Opus.** Dokładniej, ale kilka razy drożej i wolniej. **Ryzyko obecnego wyboru:** Haiku może przeoczyć subtelny błąd. Dlatego werdykt NIEZALICZONE zawsze wygrywa, a przed PR do `main` przegląd robi jeszcze człowiek (Kacper).
- **Modele są wpisane na sztywno** (`claude-opus-5-5`, `claude-haiku-5-5`). Alternatywa to aliasy `opus` / `haiku`, które same przechodzą na nowsze wersje: wygodniej, ale zachowanie agentów może się zmienić bez naszej wiedzy.

## Jak uruchomić

W rozmowie z Claude Code: „użyj plannera do …”, „odpal code-reviewer na ostatniej fali”, albo `@ui-taster sprawdź ekran Home`.
