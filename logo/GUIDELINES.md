# Sleep Nest — instrukcja logo

**Idea:** gniazdo w kształcie półksiężyca kołysze mały księżyc. *Sleep* to księżyc, *nest* to gniazdo, a całość oznacza bezpieczny sen.
Znak zbudowany jest wyłącznie z łuków okręgów na siatce 256 × 256.

![Logo](final/sleepnest-horizontal.png)

## Kolory

| Nazwa | HEX | RGB | CMYK (orientacyjnie) | Do czego |
|---|---|---|---|---|
| **Noc** (granat) | `#1C1A4A` | 28 26 74 | 62 65 0 71 | napis, księżyc na jasnym tle, tło ikony |
| **Fiolet snu** | `#7259E8` | 114 89 232 | 51 62 0 9 | gniazdo (zawsze), akcenty, przyciski |
| **Poświata** | `#EEE8FF` | 238 232 255 | 7 9 0 0 | księżyc i napis na ciemnym tle |

Kontrast (WCAG): Noc na bieli 16,2 : 1, Fiolet na bieli 4,9 : 1 (wystarcza nawet dla zwykłego tekstu), Poświata na Nocy 13,6 : 1.
Fiolet na Nocy ma kontrast 3,3 : 1. Wystarcza dla grafiki, ale nie dla drobnego tekstu.
Wartości CMYK są przeliczone automatycznie. Do druku poproś drukarnię o próbę albo dobierz kolor Pantone z wzornika.

**Krój pisma:** Nunito ExtraBold (licencja SIL Open Font License, darmowa także do logo). W plikach logo napis jest już zamieniony na krzywe, więc czcionka nie jest potrzebna. Do tekstów w aplikacji pasuje Nunito (Regular, Bold).

## Wersje

| Plik (`final/`) | Kiedy |
|---|---|
| `sleepnest-horizontal.svg` / `-on-dark.svg` | domyślne logo: strona, nagłówek, slajdy |
| `sleepnest-stacked.svg` / `-on-dark.svg` | wąskie, kwadratowe miejsca: plakat, okładka, ekran startowy |
| `sleepnest-symbol.svg` / `-on-dark.svg` | sam znak, od 48 px w górę |
| `sleepnest-symbol-small.svg` / `-on-dark.svg` | **wersja do małych rozmiarów:** grubsze gniazdo, większy księżyc; poniżej 48 px |
| `sleepnest-app-icon.svg` | ikona aplikacji (granatowy kafelek) |
| `sleepnest-wordmark.svg` | sam napis, gdy znak jest już obok (np. w stopce) |
| `*-black.svg`, `*-white.svg`, `*-mono-*.svg` | wersje jednokolorowe: druk w jednym kolorze, grawer, wycinanie folii |
| `web/` | favicon.ico, favicon.svg, ikony PWA, `site.webmanifest` i `head-snippet.html` do wklejenia w `<head>` |

## Pole ochronne i minimalne rozmiary

- **Pole ochronne:** wokół logo zostaw wolną przestrzeń o szerokości **średnicy księżyca** (około 30% szerokości znaku). W tym polu nie umieszczaj tekstu, krawędzi ani innych grafik.
- **Minimalne rozmiary:** logo poziome ma co najmniej **120 px / 25 mm** szerokości, sam znak co najmniej **16 px / 6 mm**. Poniżej 48 px używaj wersji `symbol-small`.

## Tła

- Na białym i jasnym tle używaj wersji podstawowej: gniazdo w kolorze Fioletu, księżyc i napis w kolorze Nocy.
- Na tle Noc i innych ciemnych tłach używaj wersji `-on-dark`: gniazdo w kolorze Fioletu, księżyc i napis w kolorze Poświaty.
- Na zdjęciach i kolorowych tłach używaj wersji białej (`-white`) albo jednokolorowej Noc.

## Czego nie robić

- Nie zmieniaj proporcji, nie obracaj i nie rozciągaj logo.
- Nie zmieniaj kolorów, nie dodawaj gradientów, cieni ani obrysów.
- Nie przesuwaj księżyca względem gniazda i nie dodawaj gwiazdek ani liter „Zzz”.
- Nie składaj napisu na nowo inną czcionką. Używaj gotowych plików.
- Nie stawiaj fioletowego gniazda na fioletowym tle.

## Notatki przekazania

- Prezentacja z makietami: `presentation.html`, slajdy jako obrazy w `slides/`.
- Sprawdzone: czytelność przy 16, 32 i 64 px, wersje jednokolorowe i odwrócone, kontrast kolorów.
- Do zrobienia: przed publicznym użyciem sprawdź znaki towarowe (np. w bazie EUIPO) i przeszukaj podobne grafiki odwrotnym wyszukiwaniem obrazem. Nie mogę zagwarantować, że nazwa i znak są wolne.
