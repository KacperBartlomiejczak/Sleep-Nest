# Plan 1: testy (jest-expo + React Native Testing Library) i ESLint

## Cel
Dać projektowi narzędzia, które automatycznie sprawdzają kod: testy (czy aplikacja robi to, co ma) i lint (czy kod nie ma typowych błędów i trzyma jeden styl). Bez testów zasada TDD z `AGENTS.md` nie może działać.

## Decyzje
- **Testy: `jest-expo` + `@testing-library/react-native`.** To zestaw polecany w dokumentacji Expo; `jest-expo` udaje telefon, a Testing Library sprawdza ekran tak, jak widzi go użytkownik (po tekście i etykietach dostępności, nie po wewnętrznym kodzie).
  - Alternatywa: Vitest. Szybszy, ale React Native z nim słabo współpracuje. Ryzyko: dużo ręcznej konfiguracji i dziwne błędy.
  - Ryzyko wybranego: Jest jest wolniejszy przy dużej liczbie testów.
- **Lint: `eslint-config-expo` przez `npx expo lint`.** Oficjalna konfiguracja Expo, zna React, hooki i TypeScript.
  - Alternatywa: Biome. Dużo szybszy, ale nie ma reguł dla hooków Reacta. Ryzyko: przepuści błędy typu „hook w warunku”.
  - Ryzyko wybranego: przy formatowaniu trzeba by osobno dodać Prettier (poza tym planem).

## Fale
- **W1.1** Instalacja `jest-expo`, `jest`, `@types/jest`, `@testing-library/react-native`; preset w `package.json`; skrypt `npm test`.
  - Test najpierw: `src/i18n/i18n.test.ts` — polski i angielski mają te same klucze, domyślny język to polski. Czerwony przed instalacją (brak runnera), zielony po.
- **W1.2** ESLint: `npx expo lint` tworzy `eslint.config.js`; skrypt `npm run lint`; błędy w obecnym kodzie poprawione.
- **W2.1** `AGENTS.md` i agenci: komendy `npm test` i `npm run lint` w sprawdzaniu.

## Ryzyka i otwarte pytania
- Brak.

Status: zaakceptowany (Kacper, w czacie: „dodaj React Native Testing Library oraz skonfiguruj eslinta”)
