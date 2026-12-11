Sleep Nest is a sleep-tracking mobile app (React Native + Expo + TypeScript, iOS and Android, Polish `pl` and English `en`). The direction is **Lunar Dawn**: the transition from night to morning. It should feel like a gentle move from rest to daylight, not a clinical monitoring instrument. Dark-first, with a complete light theme.

Build with the tokens in `tokens.json`. Use semantic names (`text-primary`, `surface`, `accent`), never raw palette hex, in feature code. If a token is missing, add it centrally first.

## Content fundamentals

- Voice is calm, human and non-judgmental. Use short sentences at bedtime.
- Say what happened with context, never a verdict. Write "Last night was shorter than usual. Take today at your own pace." Never "You failed your goal".
- Avoid the words "bad", "failed", "unhealthy", "perfect" and "you should have". Never imply a score is a medical diagnosis.
- Uncertain insights use "might", "may" and "could": "Your bedtime was later on nights with less Deep sleep. This may be a pattern worth exploring."
- Empty states invite instead of scold: "Your first night starts here." / "A few more nights will help reveal your pattern."
- Polish is a first-class locale. Example pairs: "Start sleep session" / "Rozpocznij sesję snu"; "End session" / "Zakończ sesję"; "Sleep log saved." / "Zapisano wpis snu."
- All copy lives in i18n resources for `pl` and `en`, never in component source. Format time, dates, durations and plurals with the locale.
- No emoji as decoration.

## Color

- Brand anchors are the approved brief colors: `brand-midnight` `#1B1842`, `brand-violet` `#6C5CE7`, `brand-lavender` `#EAE6FF`. Do not substitute colors sampled from supplied SVG assets.
- Dark screens sit on midnight blue: `background` `#060A16` under `background-glow` (Standard: ambient top glow plus a faint indigo depth glow) or `background-glow-senior` (Senior: soft vertical gradient). dark-hc also has a deep sapphire glow (`#12275C` → `#040712`) but every text colour stays above 10:1 even at its brightest point. Cards use `surface` with `surface-border` and `surface-highlight` so they lift off the canvas.
- Light surfaces are warm ivory: `background` is `#F8F6F2`, never pure white as a large page background.
- Selected states must be unmistakable: `selected-fill` (sapphire-to-indigo), `selected-border`, `selected-glow`, white `selected-text` and `selected-icon` for active bars. Senior adds the solid `selected-badge` “Selected” pill with a check; dark-hc uses the `#16337A` → `#262578` gradient, a 2.5px `#B5CEFF` border, the badge and the 3px white focus ring.
- Primary actions use `button-primary-fill` (sapphire `#3568FF` to indigo `#5B4BFF`) with `button-primary-highlight`; dark-hc is an ice-blue gradient (`#DCE8FF` → `#C2D4FF`) with `#050812` ink and a 2px white border on hover. `accent` (`#6B9BFF`, `#A8C7FF` in dark-hc) carries links, switches and selected borders.
- Secondary buttons are navy (`button-secondary-*`); ghost buttons use neutral off-white text (`button-ghost-text`), never link blue.
- Safety alert buttons are serious deep crimson (`button-danger-*`, `#C81E3A`, `#991129` in dark-hc) with a white label, so emergencies stand apart from the cool blue UI. No pastel pink anywhere. `button-danger-focus` replaces the normal focus ring on them.
- Disabled buttons use `button-disabled-fill` and `button-disabled-text`; dark-hc adds a dashed border, a lock icon and “(unavailable)”.
- `brand-dawn` is a supporting morning accent only. It is never a warning or error color and never replaces violet.
- Text: `text-primary` for main content and primary metrics, `text-secondary` for supporting text, `text-tertiary` for metadata, `text-disabled` only on disabled controls.
- `accent` is a light iris in dark themes, so marks on it (switch thumbs, selected chips) use `text-on-accent` dark ink. Primary morning metrics target AAA (7:1).
- Semantic colors: `success`, `warning`, `error`, `info`. `error` is for actual failure and destructive confirmation only. Low sleep is never red.
- Sleep stages use `stage-awake`, `stage-rem`, `stage-light`, `stage-deep`. Always pair with a label, duration and a secondary encoding: dotted or short hatch for Awake, diagonal hatch for REM, solid for Light, dense hatch for Deep.
- Recovery states use `recovery-optimal`, `recovery-fair`, `recovery-low`. Low recovery is supportive amber or lavender with the copy "Take today at your own pace". Color is never the only encoding.

## Typography

- Headings and display numbers: Nunito, weights 600 and 700 (`@expo-google-fonts/nunito`). Body, UI and numbers: Nunito Sans, weights 400, 500, 600, 700 (`@expo-google-fonts/nunito-sans`). Fallback: the platform system font. Load only the weights used; avoid synthetic bold.
- Styles: `display` 36/44, `h1` 30/38, `h2` 24/32, `h3` 20/28, `title` 18/26, `body` 16/24, `bodyMedium` 16/24 semibold, `bodySmall` 14/20, `label` 13/18, `caption` 12/16, `micro` 11/14.
- Use `display` for the sleep score and `h2` for time asleep on Today. Use `micro` for non-essential chart annotation and tab labels only.
- Enable tabular numerals (`fontVariant: ['tabular-nums']`) for durations, clock times, scores and trend values: `7h 42m`, `07:15`, `78`.
- Allow font scaling. Test at 100%, 130% and 200%. Use no fixed-height text containers; cards grow, chart labels move to a separate legend, critical metrics are never truncated.

## Spacing, layout and shape

- Spacing is a 4-unit scale: `space-1` to `space-20` (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80). No off-scale values.
- Screen inset is `screen-inset-compact` (20) and `screen-inset-wide` (24) from 400dp wide. Sections are `section-gap` (24) apart. Cards use `card-padding` (16), hero cards `hero-card-padding` (20), content gap 12. Center content at `content-max-width` (560).
- Use safe-area context. Tab bar bottom padding is the safe area plus 8. Never put interactive content under system bars.
- Minimum target is `min-touch-target` (48 × 48). The preferred bedtime control is `night-touch-target` (64). The hero control hit area is `hero-touch-target` (176).
- Keep primary actions in the lower half but leave the bottom 80dp clear of dense controls. Never place a destructive action next to the primary action without separation.
- Radii: `radius-xs` tags, `radius-sm` ghost buttons and list rows, `radius-md` cards and buttons, `radius-lg` hero cards, dialogs and sheet corners, `radius-xl` large organic panels, `radius-pill` chips, `radius-circle` round controls. No one-off radii.
- Brand geometry is crescent arcs, offset circles and soft asymmetric curves. Build crescents from paired circles or clipped rounded shapes. No starbursts, no neon glow. Use the motif in progress, section transitions and empty states, never behind dense text.

## Elevation

- Level 0 `background`; level 1 `surface` with `shadow-1`; level 2 `surface-elevated` with `shadow-2`; level 3 `surface-elevated` with `shadow-3`; level 4 `overlay` scrim with no shadow.
- iOS uses `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`; Android uses `elevation` 0, 1, 3, 6, 0. In dark mode do not raise shadow opacity; use tone and `border`.

## Motion

- Motion is slow and purposeful. Durations: instant 0, fast 120, standard 220, gentle 360, slow 520, breath 4000 ms.
- Easing: standard cubic-bezier (0.22, 1, 0.36, 1); enter (0.16, 1, 0.3, 1); exit (0.4, 0, 1, 1); breathing ease-in-out at 4000 ms, scale 1.00 to 1.025, off during active recording.
- Press scales to 0.98 over 120 ms. Confirmation fades over 220 ms with no bright flash. Summary reveals over 360 ms fade and translate. AI insight text fades in over 360 ms and is never typed out character by character.
- Never use an endlessly pulsing ring while recording. Animate the sleep ring once on first reveal only.
- Respect OS reduced motion: replace spatial transitions with immediate changes or a 100 ms opacity fade, and disable breathing, pulsing and chart draw animation. Never convey status by animation alone.
- Night mode has no harsh flashes, no decorative star animation and no shimmer.

## Iconography

- Use `lucide-react-native` only, stroke width 1.8, outline style. Sizes 16, 20, 24 and 28dp: 24 for primary navigation, 20 for inline actions.
- Icon-only controls need an accessibility label and a 48dp hit area. Do not mix emoji, filled packs or other icon libraries.
- Approved motifs where the meaning is clear: moon, sunrise, clock, chart, tag, settings, microphone, shield.

## Data visualization

- Hypnogram: plot at least 144dp tall, four stage bands, time axis with start, midpoint and end in the locale format, legend always visible or one tap away. Do not smooth beyond the source data. Provide an accessible summary of time asleep, stage durations and stage order.
- Sleep ring: 10dp stroke, 96 to 120dp diameter, round cap. Put the numeric value and label outside the ring.
- Trend bars: minimum bar width 8dp, minimum gap 4dp. The selected bar uses `accent` plus a visible label. State units and the selected range. No 3D and no decorative gradients.
- Goal bar: 8dp, `radius-pill`. Show exact duration and target as text. Clamp fill at 100% and label actual duration separately, so more sleep never reads as always better.
- Every chart has a plain-language interpretation and a concise accessible summary, not one announcement per point.
- Empty-state illustrations: a crescent, a horizon and one secondary object, built from vector primitives, at most 180dp wide. Text and the action stay primary.

## Variants and themes

- Every screen and component ships in three variants: **Standard** (Dark and Light themes), **Senior** (the Senior type group: body 20, nothing below 18; targets 56 to 64; no charts; every button has text) and **Accessibility** (the `dark-hc` and `light-hc` themes, text at least 7:1, 3dp `focus-ring`, never color alone, reduced-motion states). Details are in Patterns.
- `critical-surface` / `critical-text` are only for real safety alerts (family safety escalation). `caution-surface` / `caution-text` are for things worth checking, such as possible breathing pauses. Low sleep and scores are never red.
- Navigation, all modes: Home, Alarm, Mattress, Profile. Settings lives inside Profile, never in the tab bar.

## Principles

- Night is a low-stimulation space: static layouts, subdued borders, large controls. No white flashes.
- Data without guilt: context, not failure states.
- Two-second morning scan: score, time asleep and sleep goal in the first viewport, before any insight paragraph.
- Gentle precision: clear units and ranges, no unexplained decimals or pseudo-clinical precision.
- AI is an interpretation, labeled and styled apart from measured data.
- Fast before bed: routine tags are one tap and save.
- Accessible by default: 48dp targets, text labels and non-color cues.

Components, screens, states, AI and accessibility rules continue in the Components and Patterns sections.
