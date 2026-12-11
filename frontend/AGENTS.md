# AGENTS.md — frontend (Sleep Nest mobile app)

Instructions for agents and humans working in `frontend/`. The root [`../AGENTS.md`](../AGENTS.md) still applies; this file adds to it. Claude Code loads it through [`CLAUDE.md`](CLAUDE.md).

**Owners:** Kacper (team lead), Daniel. Board tag `mobile`.

## What this app is

The phone app for the Sleep Nest mattress. People open it in the morning to see how they slept, set the alarm and bedtime sounds in the evening, change mattress settings, and manage the family safety contacts. All data comes from the backend; the app talks to the mattress directly only once, over Bluetooth, to give it the home Wi-Fi password.

## Stack

- **React Native + Expo + TypeScript** (iOS and Android).
- **Dev build, not Expo Go**: Bluetooth (`react-native-ble-plx`) does not work in Expo Go.
- Fonts `@expo-google-fonts/nunito` and `@expo-google-fonts/nunito-sans` (see `docs/design/README.md`).
- Push: `expo-notifications` (Expo Push). PDF share: `expo-file-system` + `expo-sharing`.
- Navigation: **Expo Router** (file-based, `app/`). Styling: **NativeWind 4** (Tailwind 3.4 classes). Server data: **TanStack Query**. App state on the phone: **Zustand**. Validation of API responses and forms: **Zod**. Translations: **i18next + react-i18next + expo-localization**.

### Folder layout

```
app/_layout.tsx        ← root: QueryClientProvider, global.css, i18n
app/(tabs)/            ← Home (index), Alarm, Mattress, Profile
src/i18n/pl.ts, en.ts  ← all user-facing strings; en.ts must match pl.ts's shape
src/api/               ← the only place that calls the backend (see below)
tailwind.config.js     ← TODO: map docs/design/tokens.ts into theme.extend
```

### Commands

- `npm install`, then `npx expo start` (press `a` / `i`; needs the dev build installed on the device, not Expo Go).
- Dev build: `npx expo run:android` / `npx expo run:ios` locally, or EAS (`eas build --profile development`, TODO set up `eas.json`).
- Checks: `npm test` (Jest + React Native Testing Library), `npm run lint` (ESLint, `eslint-config-expo`), `npx tsc --noEmit`, `npx expo-doctor`.
- Tests live next to the code (`src/**/x.test.ts`) or in `__tests__/`, never inside `app/`: Expo Router would treat them as screens. Query the screen the way a person sees it (`getByRole`, `getByText`, labels), not by internal details.

## Contract with the backend

[`docs/frontend-contracts.md`](docs/frontend-contracts.md) is the source of truth for every endpoint, type and error the app uses. Read it before writing any API code.

- All API calls live in one layer (`src/api/`). Screens never call `fetch` directly.
- `EXPO_PUBLIC_API_URL` holds the base URL; `EXPO_PUBLIC_USE_MOCKS=true` serves the examples from the contract (§6, §8) instead of the backend, so screens can be built before the backend exists.
- When the backend publishes `/openapi.json`, generate types from it (`npx openapi-typescript <url>/openapi.json -o src/api/schema.ts`) instead of writing them by hand.
- Need new data? Change the contract in a PR first, then the code.

## Design

**Concept design (source of truth for screens and navigation):**
https://claude.ai/artifact/1r1DEsZfwtNSbLsV8RSfNS

[`docs/design/`](docs/design/README.md) (with `tokens.ts` / `tokens.json`) stays the source for colours, typography, spacing, radii and tone of voice. Where the canvas and the design system disagree about screens or tabs, the canvas wins. The canvas is drawn in English; the app ships in **Polish by default, with English** as the second language, so translate its copy.

### Three display modes

Every screen exists in three versions, chosen in onboarding step 1 and in Profile → Settings. The choice is stored on the phone, not in the backend.

| Mode | What changes |
|---|---|
| **Standard** | Dark theme, 48 dp minimum targets, cards in 2 columns where they fit, alarm time on a wheel, small press animation (scale 0.98, 120 ms) |
| **Senior** | Bigger type, 56–64 dp targets, every card full width, verdict first and fewer numbers, alarm time with big "Earlier / Later" steppers, one main alarm, no spatial motion |
| **High contrast** (Accessibility) | WCAG AAA: text ≥ 7:1, 3 px focus ring, patterns and text labels on top of colour, no motion at all, screen-reader announcements for status changes |

Changing the mode applies instantly (220 ms crossfade, nothing slides).

### Screens

**Bottom navigation: Home · Alarm · Mattress · Profile** (fixed at the bottom).

1. **Login**: mode switcher at the top (Standard / Senior / High contrast), email + password, "Create an account". On error keep the email, move focus to the error box, never say which field was wrong. Phone code login and "Forgot password?" are out of scope for now (contract §9).
2. **Onboarding (5 steps)**, progress as text "Step 2 of 5 · About you" plus segments:
   1. Display mode
   2. About you: age, weight (kg/lbs), height (cm/ft), biological sex (optional), used to calibrate the sensors
   3. Health & family safety: "Do you have diagnosed or suspected sleep apnea or heavy snoring?" (yes / no / not sure), family contact (name, relationship, phone), alert after 10 / 12 / 14 h without movement; can be skipped
   4. Connect the mattress (the pairing flow below)
   5. Wake-up vibration: strength Gentle / Medium / Strong and "Test mattress vibration"
3. **Mattress pairing (4 steps)**: Get ready → Pair via Bluetooth (searching, found mattress card, error "not found" after 30 s with Try again / Need help) → Home Wi-Fi (strongest 2.4 GHz network preselected, "Change network", password field, wrong password error keeps what was typed) → Connected + sensor check.
4. **Home** (first screen after waking): greeting and date, mattress status pill, **Last night** card (sleep score /100, time asleep, verdict like "A restorative night", goal and how far off, stage bar Deep / Light / REM / Awake), **Heart rate** card (overnight average, Normal / Above range against "your usual range"), **Breathing** card ("2 possible pauses · Longest 14 s", the only amber element), **Next alarm** card with a switch (off → toast "Alarm off for tomorrow" + Undo), **Family safety** banner. Score, time asleep and verdict must be visible without scrolling. Pull to refresh.
5. **Alarm & Bedtime Audio** (Alarm tab): morning alarm (time, repeat days, vibration strength, "Wake during light sleep" 15 min window, backup chime, "Add another alarm"), bedtime audio from the mattress speakers (Soft Rain, Ocean Waves, Calm Piano, Pink Noise, volume, "Auto-stop when I fall asleep", fallback timer 30/45/60 min, "Start bedtime audio"). **Phase 2:** the mattress has no speaker yet, so for now show this section with a "Wkrótce" (Coming soon) label and disabled controls, and don't call the audio endpoints.
6. **My Mattress** (Mattress tab): mattress name and connection, "Test vibration", "Recalibrate", alarm vibration settings (strength, pattern Gradual wave / Steady pulse / Rhythmic tap), sleeping zone Full / Left / Right (the drawing moves with it), breathing and movement sensitivity, side status light (Auto-off / Dim / Always on), Wi-Fi network and "Change Wi-Fi or re-pair". Senior shows alarm time, strength and test first and folds sensitivity into one switch.
7. **Profile**: avatar, name, body details + "Edit details" (sheet, toast "Saved. Your mattress will recalibrate tonight."), emergency contacts (primary + invitation to add a second), "Send test notification", health reports (breathing pause history, heart rate trends, "Export sleep & apnea report (PDF)"), settings (display mode, notifications, language, privacy, sign out).

### Family safety banner

- **A · Active protection**: calm, normal surface. "Inactivity monitoring is on. Family contact: Anna. If there's no movement for 12 hours, we'll alert her."
- **B · Alert triggered**: the only place red appears in the app. Appears instantly with no animation, takes focus (starting on "I'm OK – cancel alert"), stays until answered, strong haptic if allowed. Buttons "I'm OK – cancel alert" and "Call Anna". Answering collapses it to A with a toast "Anna has been told you're OK."

The flow behind it (phone asks first, then the mattress sends an SMS from its SIM card) is in the contract §4.7.

## Rules for app code

1. **Tokens only.** Colours, spacing, radii and fonts come from `docs/design/tokens.ts`. No hex values in components.
2. **Health wording.** Breathing pauses are "possible pauses", always with "This isn't a diagnosis. If it keeps happening, talk to a doctor." Heart rate above range uses caution amber, never red, never a pulsing heart.
3. **No fake data.** A missing value is `null` and shows as "—" or an empty state, never `0`. Mocks are marked as mocks.
4. **Accessibility in every mode.** Real buttons with labels, `accessibilityRole`, `accessibilityLabel` on icon-only buttons, status changes announced (`accessibilityLiveRegion` / `AccessibilityInfo.announceForAccessibility`), 48 dp minimum touch targets (more in Senior), respect reduced motion (`AccessibilityInfo.isReduceMotionEnabled`).
5. **Validation**: check a field when the person leaves it, not while they type; once it shows an error, re-check on every keystroke. On submit, show a summary at the top and move focus to it.
6. **Polish first.** Every user-facing string goes through the translation layer, Polish default, English second. Backend sends codes (`soft_rain`, `wrong_password`), the app turns them into text.
7. **Secrets**: the Wi-Fi password only travels over BLE to the mattress and is never logged, stored or sent to the backend.
8. **Zod is the source of truth for data shapes.** Write the Zod schema first and derive the type from it: `type Alarm = z.infer<typeof alarmSchema>`. Never write a separate `interface` or `type` for data a schema describes, so the type and the runtime check can't drift apart. Validate every backend response with its schema in `src/api/`.
9. **Simplicity first.** Minimum code that solves the problem, nothing speculative.
   - No features beyond what was asked.
   - No abstractions for single-use code.
   - No "flexibility" or "configurability" that wasn't requested.
   - No error handling for impossible scenarios. (Zod validation at boundaries is not this: external input is never "impossible".)
   - If you write 200 lines and it could be 50, rewrite it.
   - Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## How work is done: plan → approval → red tests → code

Every feature and every fix follows these steps, in this order. Agents never skip one.

1. **Plan first.** Before any code, write a plan and save it:
   - a feature: `prompts/<feature-name>/plan-<n>.md`, where `<n>` is the plan number for that feature (`plan-1.md`, then `plan-2.md` for a revised or follow-up plan; never overwrite an earlier plan),
   - a fix: `prompts/<feature-name>/fix.md`.
   `<feature-name>` is short kebab-case, for example `prompts/home-screen/plan-1.md`.
2. **Wait for Kacper's approval.** The plan starts with `Status: awaiting approval` (template: `.claude/agents/planner.md`). No tests or code are written until Kacper approves it in chat; then the status becomes `Status: approved`. If he asks for changes, write the next `plan-<n+1>.md`.
3. **TDD: red tests first.** Write the tests the plan lists and run them: they must fail (red) for the right reason, because the feature does not exist yet. A test that passes before the code exists tests nothing.
4. **Implement** until the tests pass (green), then clean up with the tests still green.
5. **Check**: `npm test`, `npm run lint`, `npx tsc --noEmit`, and the manual checks below.

Every plan lists, for each step, the tests to write first and what they prove.

Test runner: `jest-expo` + `@testing-library/react-native` (`npm test`).

## AI agents

Subagents (planner, code-implementor, code-reviewer, ui-taster, cve-skanner) live in `.claude/agents/` and are described in [`docs/agents/subagents.md`](docs/agents/subagents.md). Which skill runs when: [`docs/agents/skills.md`](docs/agents/skills.md). Plans go to `prompts/` as described above.

## Checking your change

Automated tests come from the TDD steps above. Before a PR, all tests pass, and:

1. Run the app in all three display modes, at a small phone (~375 pt) and with the system font size increased.
2. Turn on reduced motion and a screen reader (VoiceOver / TalkBack) for screens you changed.
3. If you touched the API layer, run once with `EXPO_PUBLIC_USE_MOCKS=true` and once against the dev backend if it is up.
