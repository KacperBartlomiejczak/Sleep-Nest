# Components

Every component uses semantic tokens and i18n keys. Sizes below are base sizes; allow growth for dynamic type. Document variants and the states default, pressed, focused, disabled, loading and error for each reusable component.

## Buttons

| Variant | Height | Radius | Fill / text | Border |
|---|---:|---:|---|---|
| Primary | 52 | `radius-md` | `accent` / contrast-safe `text-on-accent` | none |
| Secondary | 52 | `radius-md` | `accent-soft` / `text-primary` | 1dp `border` |
| Ghost | 48 | `radius-sm` | transparent / `accent` | none |
| Destructive | 52 | `radius-md` | `error` / white | none |

- Horizontal padding 20, label `bodyMedium`, minimum width 48.
- Pressed: fill `accent-pressed`, scale 0.98 for 120 ms. Focused: 2dp outline, 2dp offset, `info`. Disabled: `text-disabled` on `surface-sunken` at full opacity, never opacity alone.
- Loading keeps width and shows an 18dp indicator with an accessible "Loading" label. Errors appear as field-level text below; the button stays stable.
- On dark-theme `accent`, use `neutral-950` ink for normal-size labels.

## Icon button

- 48 × 48 frame, icon 20 or 24, `radius-md`. Transparent by default; pressed `surface-selected`; focused 2dp `info` outline; disabled icon `text-disabled`. Loading swaps the icon for an 18dp spinner. Errors use an adjacent message, not a permanently red icon.

## Start Sleep / Wake Up hero button

- Outer diameter 176, inner action disc 144, crescent ring 8dp in low-contrast lavender, hit target the full 176.
- Start fill: `brand-violet` in light theme; contrast-safe `accent-pressed` with a white label in dark theme. Wake Up fill: `brand-plum` / `surface-elevated` with a `text-primary` label.
- States: idle, pressed (0.98 / 120 ms), recording (static ring plus elapsed time), stopping-confirmation, disabled, permission-blocked. Never an endlessly pulsing ring.

## Time picker / alarm wheel trigger

- Trigger row at least 56 tall, `radius-md`. Selected time in 20sp tabular numerals.
- The wheel exposes accessible increment and decrement controls and a textual selected-time value. A smart alarm shows both target wake time and window start; never hide the actual alarm time. A disabled state explains why alarm setup is unavailable.

## Context chips

- Height 40, horizontal padding 12, `radius-pill`, optional 16dp icon, text 13sp semibold (`label`).
- Default: `surface`, `text-secondary`, `border`. Selected: `surface-selected`, `text-primary`, checkmark. Pressed: accent-soft overlay. Focused: 2dp `info` outline. Disabled: `surface-sunken`, `text-disabled`. Saving shows a spinner in the chip without shifting layout. Errors are an inline message below the group.
- Tags: caffeine, screen time, stress, workout, alcohol, late meal, travel, illness, nap, other.

## List rows

- Minimum height 56, horizontal padding 16, leading icon 20, title `bodyMedium`, supporting line `caption`, trailing value or chevron centered.
- Pressed `surface-selected`; focused outline; disabled uses disabled tokens. Loading is a two-line skeleton; error is an inline retry row.

## Cards

Standard card: `radius-md`, padding 16, gap 12. A card is pressable only if the whole card is interactive; otherwise do not imply clickability. States: loading skeleton, empty explanation, error with retry, offline cached values with a timestamp.

| Card | Anatomy | Special rules |
|---|---|---|
| Sleep Score hero | label, score, recovery state, time asleep, goal progress | In the first viewport; the score is never the only headline |
| Hypnogram stage | title, chart, axis, legend, stage durations | Stage colors plus labels plus a screen-reader summary |
| AI Insight | sparkle or brain icon, "Sleep Nest insight" label, observation, evidence, optional action | On `accent-soft`; visually distinct from measured metrics |
| Streak / Consistency | metric, comparison period, small trend | No shame language, no broken-streak red |

## Bottom sheet

- Top radius `radius-lg`, 36 × 4 drag handle, top padding 12, horizontal padding 20. Scrim is `overlay` at 48% in dark and 32% in light.
- Snap points 50% and 85%; full height only for complex forms. Focus is trapped while modal, the close button has a 48dp target, Android back dismisses if safe. The keyboard must resize or scroll content and never obscure Save.

## Bottom tab bar

- Four tabs in every mode, in this order: **Home** (morning summary, heart rate, breathing, next alarm, family safety strip), **Alarm** (vibration alarm), **Mattress** (connection status, Bluetooth and Wi-Fi, mattress settings), **Profile** (account, family safety contacts, and all app settings). Settings is never a tab: it lives inside Profile.
- Standard: minimum height 64 plus safe area, icon 24, label 11sp (`micro`), centred. Accessibility: height 72, label 14 bold, active tab shown by a 4dp top bar, outlined pill, filled icon and underlined label. Senior: height `senior-touch-target` (64) or more plus safe area, icon 28, label `senior-label` (18) bold. Every tab always shows its text label.
- Manual sleep logging is not a tab: the mattress records nights automatically.
- The Mattress tab may show a badge only while the mattress is offline; Profile only while a safety alert is unresolved.
- Selected: `accent` icon with `text-primary` label. Unselected: `text-tertiary`. Badges only for actionable unread state, never ordinary data values. Targets at least 48 in both axes.

## Segmented control

- Height 40, `radius-pill`, padding 4. Options Day, Week, Month. Selected uses `surface-selected` and `text-primary`; unselected is transparent with `text-secondary`. Changing the selection does not reset scroll unless the data context requires it.

## Progress ring and sleep goal bar

- Ring: 10dp stroke, 96 to 120dp diameter. Goal bar: 8dp, `radius-pill`. Show exact duration and target as text. Clamp visual fill at 100% and label actual duration separately.

## Toast / snackbar

- Minimum height 48, max width 560, `radius-sm`, bottom offset safe area plus 16. Duration 3,500 ms, or 5,000 ms with an action; persistent errors stay until resolved or dismissed. Never use for critical destructive confirmation or permission rationale.

## Dialog

- Width min(view width minus 40, 420), `radius-lg`, padding 24. Title `h3`, body `body`, actions at least 48 tall. Separate the destructive action from the safe one; the safe action has default focus. The stop-recording dialog states what data will be saved or discarded.

## Skeleton loaders

- `surface-sunken` base with a static lighter overlay and no shimmer in night mode. Match the final content shape. No fake numeric values. Reduced motion and night mode always show a static skeleton.

## Empty states

- Illustration at most 180dp, title `h3`, body at most three lines, one primary action. First night: explain how to record a night. Trends: explain how many nights are needed before comparisons help. Avoid "No data!" and never show fabricated sample data.
