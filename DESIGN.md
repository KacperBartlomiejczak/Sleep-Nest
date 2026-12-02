# Sleep Nest — Design System

**Version:** 1.0.0  
**Status:** Approved visual direction — Lunar Dawn  
**Platform:** React Native + Expo + TypeScript (iOS and Android)  
**Locales:** Polish (`pl`) and English (`en`)  
**Theme strategy:** Dark-first, with a complete light theme

> **Brand source of truth:** The user approved the exact brief colors: Midnight Navy `#1B1842`, Twilight Violet `#6C5CE7`, and Soft Lavender `#EAE6FF`. Do not replace these with colors sampled from the supplied SVG assets.

## 0. Design direction — Lunar Dawn

Lunar Dawn expresses the transition from night to morning. The dark theme uses a midnight-plum foundation with low-glare lavender surfaces; the light theme uses warm ivory and a muted lavender tint. Organic crescent forms are used as a restrained brand motif in progress, section transitions, and empty-state illustrations—not as decoration behind dense text. The interface should feel like a gentle transition from rest to daylight rather than a clinical monitoring instrument.

**Signature visual rules**
- Brand geometry: crescent arcs, offset circles, and soft asymmetric curves; no sharp starbursts or neon glow.
- Dark surfaces are tonal, not black: use the specified navy/plum neutral scale.
- Light surfaces are warm ivory, never pure white as a large page background.
- Violet is reserved for primary actions, selected states, and key data emphasis.
- Peach is a supporting morning accent; it must not replace the approved violet identity.
- Data density increases on Trends, but every chart has a plain-language interpretation.

---

## 1. Principles

| Principle | Do | Don't | Rationale |
|---|---|---|---|
| Night is a low-stimulation space | Use `dark.bg`, subdued borders, static layouts, and large controls | Flash white screens, animate decorative stars, or use high-saturation full-screen fills | Protects dark adaptation and reduces unnecessary stimulation |
| Data without guilt | Say “A shorter night than usual” and show context | Say “You failed your goal” or use red failure states for low sleep | Reduces shame and orthosomnia risk |
| Two-second morning scan | Put score, time asleep, and sleep goal in the first viewport | Put a long insight paragraph above core metrics | Supports groggy, one-handed use |
| Gentle precision | Use clear units, time ranges, and accessible charts | Show unexplained decimal scores or pseudo-clinical precision | Makes metrics understandable without overstating certainty |
| AI is an interpretation | Label AI cards and use “may be linked to” | Style AI-generated text as measured sensor output | Preserves trust and separates evidence from inference |
| Fast before bed | Keep quick log to a small set of one-tap tags and save | Require a multi-step form for a routine tag | Minimizes cognitive and interaction load |
| Accessible by default | Use 48 dp minimum targets, text labels, and non-color cues | Rely on color alone or tiny chart legends | Supports tired users and assistive technology |

---

## 2. Color

### 2.1 Brand tokens

| Token | Hex | Usage |
|---|---:|---|
| `brand.midnight` | `#1B1842` | Brand anchor, dark theme identity |
| `brand.violet` | `#6C5CE7` | Primary action and selected accent |
| `brand.lavender` | `#EAE6FF` | Soft brand tint, dark-theme high emphasis |
| `brand.lilac` | `#B8ADEE` | Secondary accent, dark-theme muted highlight |
| `brand.plum` | `#342C58` | Lunar Dawn warm dark surface accent |
| `brand.dawn` | `#E8B9A7` | Warm morning accent; never warning/error |
| `brand.dawnDeep` | `#8A514A` | Light-theme warm accent text/icon where needed |

### 2.2 Neutral scale (10 steps)

| Token | Hex | Intended use |
|---|---:|---|
| `neutral.0` | `#FFFFFF` | Text on darkest surfaces only; not page background |
| `neutral.50` | `#F8F6F2` | Warm light page background |
| `neutral.100` | `#F0ECF3` | Light raised surface |
| `neutral.200` | `#E3DDEB` | Light borders/dividers |
| `neutral.300` | `#C9C1D5` | Disabled/light tertiary text |
| `neutral.500` | `#8C849D` | Muted text; verify against each surface |
| `neutral.600` | `#6D657E` | Secondary text on light surfaces |
| `neutral.700` | `#514A65` | Strong secondary text on light surfaces |
| `neutral.800` | `#302A49` | Light-theme primary text |
| `neutral.950` | `#171329` | Deepest text/dark surface |

The scale intentionally avoids pure black and pure white as large surfaces. Rationale: tonal layering is more comfortable than stark OLED contrast.

### 2.3 Semantic colors

| Token | Hex | Use |
|---|---:|---|
| `semantic.success` | `#4F9A83` | Saved, permission granted, goal reached |
| `semantic.warning` | `#B77943` | Caution or incomplete setup |
| `semantic.error` | `#B85F68` | Actual failure, destructive confirmation |
| `semantic.info` | `#6C78B8` | Neutral informational state |
| `semantic.successSoft` | `#DDEFE8` | Light success container |
| `semantic.warningSoft` | `#F5E7D8` | Light warning container |
| `semantic.errorSoft` | `#F4E1E4` | Light error container |
| `semantic.infoSoft` | `#E5E8F7` | Light info container |

### 2.4 Sleep-stage colors

Stage colors are distinct and must always be paired with labels/legend and accessible text descriptions.

| Stage | Token | Hex | Secondary encoding |
|---|---|---:|---|
| Awake | `sleepStage.awake` | `#E6A36F` | Dotted/short hatch |
| REM | `sleepStage.rem` | `#A78BFA` | Diagonal hatch |
| Light | `sleepStage.light` | `#69AFC0` | Solid |
| Deep | `sleepStage.deep` | `#465A9B` | Dense hatch |

Do not encode stage by hue alone. Keep the stage name and duration available to screen readers.

### 2.5 Sleep quality / recovery states

Low recovery is supportive amber/lavender—not alarm red.

| State | Token | Hex | Copy direction |
|---|---|---:|---|
| Optimal | `recovery.optimal` | `#65A88D` | “A restorative night” |
| Fair | `recovery.fair` | `#C49A69` | “A little less rest than usual” |
| Low / needs rest | `recovery.low` | `#B58BA8` | “Take today at your own pace” |

### 2.6 Theme palettes

| Semantic token | Dark | Light |
|---|---:|---:|
| `background` | `#171329` | `#F8F6F2` |
| `backgroundSecondary` | `#1B1842` | `#F0ECF3` |
| `surface` | `#25203D` | `#FFFFFF` |
| `surfaceElevated` | `#302A49` | `#FFFFFF` |
| `surfaceSunken` | `#141123` | `#EDE8F0` |
| `surfaceSelected` | `#3B3262` | `#EAE6FF` |
| `textPrimary` | `#F8F5FF` | `#302A49` |
| `textSecondary` | `#C5BDD9` | `#514A65` |
| `textTertiary` | `#A49ABF` | `#6D657E` |
| `textDisabled` | `#756D8D` | `#8C849D` |
| `textOnAccent` | `#FFFFFF` | `#FFFFFF` |
| `accent` | `#9A8AF5` | `#5948D6` |
| `accentPressed` | `#8170E8` | `#4939BF` |
| `accentSoft` | `#342C58` | `#EAE6FF` |
| `border` | `#403858` | `#E3DDEB` |
| `divider` | `#342E4A` | `#E3DDEB` |
| `overlay` | `#0B0915` | `#171329` |
| `inputBackground` | `#211C37` | `#FFFFFF` |
| `placeholder` | `#A49ABF` | `#8C849D` |

**Contrast verification (WCAG 2.2 formula, sRGB):** ratios below are computed for the specified foreground/background pairs. AA normal text requires 4.5:1; large text requires 3:1. AAA normal text requires 7:1. These checks do not automatically certify every possible component state.

| Theme / pair | Ratio | Result |
|---|---:|---|
| Dark `textPrimary` / `background` | 16.8:1 | AAA |
| Dark `textPrimary` / `surface` | 14.4:1 | AAA |
| Dark `textSecondary` / `background` | 10.0:1 | AAA |
| Dark `textSecondary` / `surface` | 8.6:1 | AAA |
| Dark `textTertiary` / `background` | 6.9:1 | AA |
| Dark `textTertiary` / `surface` | 5.9:1 | AA |
| Dark `accent` / `background` | 6.3:1 | AA |
| Dark `accent` / `surface` | 5.9:1 | AA |
| Light `textPrimary` / `background` | 12.5:1 | AAA |
| Light `textPrimary` / `surface` | 14.4:1 | AAA |
| Light `textSecondary` / `background` | 7.7:1 | AAA |
| Light `textSecondary` / `surface` | 8.3:1 | AAA |
| Light `textTertiary` / `background` | 5.1:1 | AA |
| Light `textTertiary` / `surface` | 5.5:1 | AA |
| Light `accent` / `background` | 5.9:1 | AA |
| Light `accent` / `surface` | 6.3:1 | AA |
| Dark `textOnAccent` / `accentPressed` | 3.9:1 | Large text only |
| Light `textOnAccent` / `accentPressed` | 8.0:1 | AAA |

**Implementation note:** White text on dark-theme `accent` (`#9A8AF5`) and `accentPressed` (`#8170E8`) is not approved for normal-size text (3.9:1 on accentPressed). Use dark ink `#171329` on these fills, or choose a separately contrast-tested darker button fill. Primary morning metrics use `textPrimary`; large metric values should target AAA where feasible. Re-run automated contrast tests after any token change.

---

## 3. Typography

### 3.1 Font families

- **Display / headings:** `Nunito` (Expo package `@expo-google-fonts/nunito`), weights 600 and 700.
- **Body / UI / numbers:** `Nunito Sans` (Expo package `@expo-google-fonts/nunito-sans`), weights 400, 500, 600, 700.
- **Fallback:** `System` (platform system font).
- Load only the weights actually used. Avoid synthetic bold when the corresponding font file is available.

The rounded Nunito display face echoes the lowercase wordmark; Nunito Sans keeps dense values and Polish diacritics legible.

### 3.2 Type scale

All sizes and line heights are React Native logical units. Letter spacing is in logical units.

| Style | Family | Size | Line height | Weight | Letter spacing | Usage |
|---|---|---:|---:|---:|---:|---|
| `display` | Nunito | 36 | 44 | 700 | -0.6 | Morning hero number / rare title |
| `h1` | Nunito | 30 | 38 | 700 | -0.4 | Screen title |
| `h2` | Nunito | 24 | 32 | 700 | Section heading |
| `h3` | Nunito | 20 | 28 | 700 | Card heading |
| `title` | Nunito Sans | 18 | 26 | 700 | List/card title |
| `body` | Nunito Sans | 16 | 24 | 400 | Main body |
| `bodyMedium` | Nunito Sans | 16 | 24 | 600 | Emphasis / buttons |
| `bodySmall` | Nunito Sans | 14 | 20 | 400 | Supporting text |
| `label` | Nunito Sans | 13 | 18 | 600 | Field / chart labels |
| `caption` | Nunito Sans | 12 | 16 | 500 | Metadata |
| `micro` | Nunito Sans | 11 | 14 | 600 | Non-essential chart annotation only |

**Tabular figures:** enable `fontVariant: ['tabular-nums']` for sleep duration, clock times, score, and numeric trend values. Examples: `7h 42m`, `07:15`, `78`. For locales where platform/font support differs, verify alignment on both platforms.

**Dynamic type:** use `allowFontScaling` (default true) and test at 100%, 130%, and 200%. Avoid fixed-height text containers. At large text sizes, cards grow vertically and chart labels may move to a separate legend; never truncate critical metrics.

---

## 4. Spacing, layout & shape

### 4.1 Spacing scale

| Token | Value |
|---|---:|
| `space.0` | 0 |
| `space.1` | 4 |
| `space.2` | 8 |
| `space.3` | 12 |
| `space.4` | 16 |
| `space.5` | 20 |
| `space.6` | 24 |
| `space.8` | 32 |
| `space.10` | 40 |
| `space.12` | 48 |
| `space.16` | 64 |
| `space.20` | 80 |

Rationale: a 4-unit base keeps layout decisions predictable across a multi-developer team.

### 4.2 Layout rules

- Screen horizontal inset: **20 dp** on compact phones; **24 dp** when available width is at least 400 dp.
- Standard vertical section gap: **24 dp**.
- Card internal padding: **16 dp**; hero card padding: **20 dp**.
- Bottom tab safe-area padding: platform safe area + **8 dp**.
- Content max width on large screens: **560 dp**, centered.
- Use `SafeAreaView` / Expo-compatible safe-area context. Never place interactive content beneath system bars.
- Minimum interactive target: **48 × 48 dp**; preferred bedtime primary control: **64 × 64 dp**.
- Keep primary actions in the lower half of the screen, but leave the bottom 80 dp clear of dense controls where possible.
- Destructive actions must not sit adjacent to the primary action without separation.

### 4.3 Radii

| Token | Value | Use |
|---|---:|---|
| `radius.xs` | 8 | Small tags / compact inputs |
| `radius.sm` | 12 | Buttons / list row surfaces |
| `radius.md` | 16 | Standard cards |
| `radius.lg` | 24 | Hero cards / bottom sheet top corners |
| `radius.xl` | 32 | Large organic panels |
| `radius.pill` | 999 | Chips / pill controls |
| `radius.circle` | 999 | Circular controls |

Crescent geometry is created with paired circles or clipped rounded shapes; do not create arbitrary one-off radii.

---

## 5. Elevation & surfaces

Dark mode relies on tonal separation and borders rather than shadows. Light mode may use restrained shadows.

| Level | Surface token | iOS shadow | Android elevation | Use |
|---|---|---|---:|---|
| 0 | `background` | none | 0 | Screen canvas |
| 1 | `surface` | `0 1px 3px rgba(23,19,41,0.06)` | 1 | Standard card |
| 2 | `surfaceElevated` | `0 4px 12px rgba(23,19,41,0.10)` | 3 | Floating card / menu |
| 3 | `surfaceElevated` | `0 8px 24px rgba(23,19,41,0.16)` | 6 | Modal / sheet |
| 4 | `overlay` | none | 0 | Scrim |

React Native implementation: iOS `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`; Android `elevation`. In dark mode, use border `#403858` and tonal surface changes; do not increase shadow opacity to simulate elevation.

---

## 6. Iconography & data visualization

### 6.1 Icons

- Library: `lucide-react-native`.
- Default stroke width: **1.8**.
- Sizes: **16, 20, 24, 28 dp**; use 24 dp for primary navigation and 20 dp for inline actions.
- Icon-only controls must have a visible or accessibility label and a 48 dp hit area.
- Use consistent outline icons; do not mix emoji, filled icon packs, and multiple libraries.
- Use moon, sunrise, clock, chart, tag, settings, microphone, and shield motifs only where their meaning is clear.

### 6.2 Charts

**Hypnogram**
- Plot area height: **144 dp** minimum; 4 stage bands.
- Time axis: start, midpoint, end; locale-formatted.
- Stage legend always visible or immediately reachable.
- Show stage label + duration in accessible summary.
- Use `sleepStage.*` colors plus patterns/shape or labels; never hue alone.
- Avoid smoothing that implies precision beyond the source data.

**Sleep ring**
- Track width: **10 dp**; progress width: **10 dp**.
- Cap: round.
- No continuous pulsing; animate once on initial reveal only.
- Put the numeric value and label outside the ring so the metric is not encoded only by arc length.

**Trend bars**
- Minimum bar width: **8 dp**; minimum gap: **4 dp**.
- Selected bar uses accent plus a visible label.
- Always state units and selected range.
- No 3D effects or decorative gradients.

**Empty-state illustrations**
- Simple crescent + horizon + one secondary object.
- Use vector primitives or hand-authored SVG assets; no paid illustrations.
- Illustration max width **180 dp**; text/action remains primary.

---

## 7. Motion

Motion is slow and purposeful. Avoid decorative motion during active sleep recording.

| Token | Value |
|---|---:|
| `motion.instant` | 0 ms |
| `motion.fast` | 120 ms |
| `motion.standard` | 220 ms |
| `motion.gentle` | 360 ms |
| `motion.slow` | 520 ms |
| `motion.breath` | 4000 ms |

**Easing**
- Standard: cubic-bezier `(0.22, 1, 0.36, 1)`.
- Enter: cubic-bezier `(0.16, 1, 0.3, 1)`.
- Exit: cubic-bezier `(0.4, 0, 1, 1)`.
- Breathing motion: ease-in-out, 4,000 ms, maximum scale range 1.00–1.025; disabled on active recording by default.

**Microinteractions**
- Start sleep: button compresses to 0.98 over 120 ms; confirmation state fades over 220 ms; no bright flash.
- Wake up / stop: show a confirmation dialog before ending if accidental stop is plausible; after confirmation, reveal summary with a 360 ms fade/translate.
- Context tag: selected chip changes surface and checkmark over 120 ms; haptic feedback is optional and must respect platform settings.
- AI insight reveal: card content fades in over 360 ms; do not animate generated text character-by-character.

**Reduced motion**
- Respect OS reduced-motion setting.
- Replace spatial transitions with immediate state changes or a 100 ms opacity fade.
- Disable breathing/pulsing and chart draw animations.
- Never convey status only through animation.

---

## 8. Components

All components use semantic tokens and localization keys. Values below are base sizes; allow growth for dynamic type.

### 8.1 Buttons

| Variant | Height | Radius | Fill / text | Border |
|---|---:|---:|---|---|
| Primary | 52 | 16 | theme `accent` / contrast-safe `textOnAccent` | none |
| Secondary | 52 | 16 | `accentSoft` / `textPrimary` | 1 dp `border` |
| Ghost | 48 | 12 | transparent / `accent` | none |
| Destructive | 52 | 16 | `semantic.error` / white | none |

States:
- Default: token colors above.
- Pressed: darken fill using `accentPressed`; scale 0.98 for 120 ms.
- Focused: 2 dp outline, 2 dp offset, `semantic.info`.
- Disabled: `textDisabled`, `surfaceSunken`, opacity 1 (do not rely on opacity alone).
- Loading: preserve width; show 18 dp activity indicator and accessible “Loading” label.
- Error: field-level error text below; button itself remains stable unless action is unavailable.

Button horizontal padding: **20 dp**; label style `bodyMedium`; minimum width **48 dp**.

### 8.2 Icon button

- Frame: **48 × 48 dp**, icon 20 or 24 dp, radius 16 dp.
- Default transparent; pressed `surfaceSelected`; focused 2 dp info outline; disabled icon `textDisabled`.
- Loading state replaces icon with 18 dp spinner.
- Error state uses an adjacent error message, not a permanently red icon.

### 8.3 Start Sleep / Wake Up hero button

- Outer diameter: **176 dp**; inner action disc: **144 dp**.
- Start fill: `brand.violet` in light theme; use contrast-safe `accentPressed` in dark theme with white label.
- Wake Up fill: `brand.plum` / theme `surfaceElevated`; label uses `textPrimary`.
- Crescent ring: 8 dp, low-contrast lavender.
- Hit target: full 176 dp.
- States: idle, pressed (scale 0.98 / 120 ms), recording (static ring and elapsed time), stopping-confirmation, disabled, permission-blocked.
- Never use an endlessly pulsing ring while recording.

### 8.4 Time picker / alarm wheel trigger

- Trigger row: min height **56 dp**, radius 16 dp.
- Display selected time in 20 sp tabular numerals.
- Wheel picker must expose accessible increment/decrement controls and a textual selected-time value.
- Smart alarm window must show both target wake time and window start; never hide the actual alarm time.
- Disabled state explains why alarm setup is unavailable.

### 8.5 Context chips

- Height **40 dp**, horizontal padding **12 dp**, radius pill.
- Icon 16 dp optional; text 13 sp semibold.
- Default: `surface` + `textSecondary` + border.
- Selected: `surfaceSelected` + `textPrimary` + checkmark.
- Pressed: accent-soft overlay.
- Focused: 2 dp info outline.
- Disabled: `surfaceSunken` + `textDisabled`.
- Loading: not normally applicable; if saving, show spinner in chip without shifting layout.
- Error: inline validation message below group.
- Tags: caffeine, screen time, stress, workout, alcohol, late meal, travel, illness, nap, other.

### 8.6 List rows

- Min height **56 dp**; standard horizontal padding 16 dp.
- Leading icon 20 dp; title `bodyMedium`; supporting line `caption`.
- Trailing value or chevron aligned to center.
- Pressed uses `surfaceSelected`; focused uses outline; disabled uses disabled tokens.
- Loading uses 2-line skeleton; error uses an inline retry row.

### 8.7 Cards

Standard card: radius **16 dp**, padding **16 dp**, gap **12 dp**.

| Card | Anatomy | Special rules |
|---|---|---|
| Sleep Score hero | label, score, recovery state, time asleep, goal progress | First viewport; score never the only headline |
| Hypnogram stage | title, chart, axis, legend, stage durations | Stage colors + labels + screen-reader summary |
| AI Insight | sparkle/brain icon, “Sleep Nest insight” label, observation, confidence/evidence, optional action | Visually distinct from measured metrics |
| Streak / Consistency | metric, comparison period, small trend | Avoid shame language and broken-streak red |

States: loading skeleton; empty explanation; error with retry; offline cached values + timestamp. Pressed only if the whole card is interactive; otherwise do not imply clickability.

### 8.8 Bottom sheet

- Top radius **24 dp**; drag handle **36 × 4 dp**; top padding **12 dp**.
- Horizontal content padding **20 dp**.
- Scrim: `overlay` at 48% opacity in dark and 32% in light.
- Default snap points: **50%, 85%** of available height; full-height only for complex forms.
- Focus is trapped while modal; close button has 48 dp target; Android back dismisses if safe.
- Keyboard must resize/scroll content; never obscure Save.

### 8.9 Bottom tab bar

- 4 tabs recommended: Today, Trends, Log, Profile.
- Min height **64 dp** plus safe area; icon 24 dp; label 11 sp.
- Selected: accent icon + `textPrimary`; unselected: `textTertiary`.
- No badge for ordinary data values; badge only for actionable unread state.
- Touch target at least 48 dp in both axes.

### 8.10 Segmented control

- Height **40 dp**, radius pill, padding **4 dp**.
- Options: Day / Week / Month.
- Selected uses `surfaceSelected` and `textPrimary`; unselected uses transparent and `textSecondary`.
- Selection changes content without resetting scroll unless the data context requires it.

### 8.11 Progress ring / sleep goal bar

- Ring: 10 dp stroke, 96–120 dp diameter depending on context.
- Goal bar: 8 dp height, radius pill.
- Show exact duration and target as text.
- Over-goal state must not imply that more sleep is always better; clamp visual fill at 100% and label actual duration separately.

### 8.12 Toast / snackbar

- Min height **48 dp**, max width 560 dp, radius 12 dp.
- Bottom offset: safe area + 16 dp.
- Duration: 3,500 ms; actionable snackbar 5,000 ms; persistent errors remain until resolved/dismissed.
- Do not use for critical destructive confirmation or permission rationale.

### 8.13 Dialog

- Width: min(view width − 40 dp, 420 dp); radius 24 dp; padding 24 dp.
- Title `h3`, body `body`, actions min 48 dp.
- Destructive action separated from safe action; safe action is default focus.
- Stop recording dialog must say what data will be saved/discarded.

### 8.14 Skeleton loaders

- Use `surfaceSunken` base and a static lighter overlay; no shimmer in night mode.
- Shape matches final content; no fake numeric values.
- Reduced motion and night mode: static skeleton only.

### 8.15 Empty states

- Illustration max 180 dp; title `h3`; body max 3 lines; one primary action.
- First-night state explains how to record a night.
- Trends empty state explains how many nights are needed before comparisons become useful.
- Avoid “No data!” and avoid fabricated sample data.

---

## 9. Key screen patterns

### 9.1 Today / Morning Summary

**Order (top to bottom):**
1. Safe-area header: “Good morning” + localized date; optional profile icon.
2. Sleep Score hero card: score and supportive recovery label.
3. Two-column metrics: time asleep and sleep goal/target; time in bed as secondary comparison.
4. Hypnogram preview with stage legend and “See sleep stages”.
5. AI morning insight card.
6. Small “How you’ve been sleeping” trend preview.

**Two-second glanceability:** score, time asleep, and recovery state must be visible without scrolling on a typical phone. Use 36 sp score and 24 sp duration. Do not place AI prose above those values.

### 9.2 Sleep Session / Night Mode

- Background: `dark.background`; no large white areas.
- Header: low-emphasis “Sleep session” and close/help action.
- Main center: Start Sleep / Wake Up hero control, elapsed time or scheduled alarm.
- Secondary row: ambient sound and snore toggle.
- Wind-down checklist below or on prior setup screen.
- Smart alarm summary: target time + wake window.
- Keep controls static during recording; screen brightness is controlled by OS/user, never force brightness changes without explicit permission.
- Avoid showing a live score while the user is trying to sleep.

### 9.3 Trends & Insights

- Header + Day / Week / Month segmented control.
- Summary metrics: average duration, bedtime consistency, and debt/bank if defined by product logic.
- Chart card with selected range, units, and accessible summary.
- AI pattern cards below measured trends.
- Use cautious language and show sample size/time range.
- Do not present correlation as causation or overstate precision.

### 9.4 Sleep Log / Manual Entry

- Entry list grouped by date.
- “Add night” opens bottom sheet.
- Form order: bedtime, wake time, optional sleep latency/notes, context tags.
- Quick-tag flow: open sheet → tap tags → Save; common flow under 5 seconds.
- Validate wake time relative to bedtime and support overnight sessions crossing midnight.
- Editing must preserve existing values unless explicitly changed.

### 9.5 Profile & Settings

- Profile summary and sleep goal.
- Smart alarm settings.
- Health integrations with permission status and disconnect controls.
- Language: Polish / English; theme: System / Dark / Light.
- Explain data permissions before invoking OS permission prompts.
- Settings rows use clear current values and accessible switches.

---

## 10. Screen states

| State | Visual pattern | Required behavior |
|---|---|---|
| Loading | Shape-matched static skeleton | Avoid fake data; reserve layout space |
| Empty | Crescent illustration, explanation, one next action | Explain how to create first record |
| Error | Plain-language message + retry | Preserve entered data where possible |
| Offline | Cached data + “Last updated” time | Disable only network-dependent actions |
| Permission missing | Rationale + explicit “Open settings” / “Allow access” action | Never repeatedly prompt without context |
| Insufficient data | Explain required history | Do not show AI insight or misleading trend |

Example: first night should show “Your first night starts here” and a Start Sleep action; do not display a placeholder score.

---

## 11. Voice & microcopy

### Tone rules
- Calm, human, non-judgmental.
- Use short sentences at bedtime.
- Use “might”, “may”, and “could” for uncertain insights.
- Avoid “bad”, “failed”, “unhealthy”, “perfect”, and “you should have”.
- Never imply that a score is a medical diagnosis.

### Example strings (English / Polish)

| Context | English | Polish |
|---|---|---|
| Empty Today | Your first night starts here. | Twoja pierwsza noc zaczyna się tutaj. |
| Empty Trends | A few more nights will help reveal your pattern. | Jeszcze kilka nocy pomoże nam zobaczyć Twój rytm. |
| Short sleep encouragement | Last night was shorter than usual. Take today at your own pace. | Ostatnia noc była krótsza niż zwykle. Dziś działaj we własnym tempie. |
| AI insight | Your bedtime was later on nights with less Deep sleep. This may be a pattern worth exploring. | W noce z krótszym snem głębokim kładłeś się później. To może być zależność, którą warto obserwować. |
| Permission rationale | Microphone access lets Sleep Nest detect snoring during a session. Audio handling should be explained before you continue. | Dostęp do mikrofonu pozwala Sleep Nest wykrywać chrapanie podczas sesji. Zanim przejdziesz dalej, wyjaśnimy, jak przetwarzany jest dźwięk. |
| Saved confirmation | Sleep log saved. | Zapisano wpis snu. |
| Start session | Start sleep session | Rozpocznij sesję snu |
| Wake up | End session | Zakończ sesję |
| Snooze | Snooze alarm | Drzemka |
| Dismiss | Turn off alarm | Wyłącz alarm |

Use locale-aware formatting for time, dates, durations, and plural forms. All strings must live in i18n resource files, not component source.

---

## 12. AI-specific UX

### Distinguish evidence from interpretation
- Measured values use standard metric typography and neutral card treatment.
- AI observations use a dedicated card with a small “Sleep Nest insight” label and a distinct `accentSoft` surface.
- Never place AI-generated numbers in the same visual hierarchy as sensor-derived measurements without an explicit source label.

### Confidence and causality
- Use plain-language confidence: “Possible pattern”, “Likely linked”, “Not enough data yet”.
- Display sample size and observation window when available (e.g. “Based on 12 nights”).
- “Correlates with” is not “causes”. Never claim caffeine caused a stage change based only on observational data.
- Do not invent confidence percentages. A percentage may be shown only if the product team defines and validates its methodology.

### Loading and fallback
- Loading: static insight skeleton and “Looking for patterns…” copy; no animated typing.
- Insufficient data: “A few more nights will help reveal your pattern.”
- AI unavailable: hide the insight or show a clear neutral fallback; never fabricate an insight.
- Recommendations should be optional, small, and reversible.

---

## 13. Accessibility

- Minimum touch target: **48 × 48 dp**; hero control 176 dp.
- Text contrast: meet WCAG AA for normal text (4.5:1) and large text (3:1); target AAA (7:1) for primary morning metrics.
- Test every state, including disabled, selected, pressed, and error.
- Color is never the only encoding for sleep stages or recovery.
- Provide `accessibilityLabel`, `accessibilityRole`, and `accessibilityHint` where useful.
- Hypnogram accessibility summary includes time asleep, stage durations, and stage order when available.
- Focus order follows visual reading order; modal focus remains within the modal.
- Support dynamic type and 200% text scaling without clipping critical actions.
- Respect reduced motion; avoid flashing and pulsing.
- Do not announce every chart point individually by default; provide a concise summary and an optional detailed accessible data list.
- Polish diacritics and screen-reader pronunciation must be tested on iOS VoiceOver and Android TalkBack.

---

## 14. Team & agent rules

### Source of truth
- `DESIGN.md` defines design decisions and usage.
- `apps/mobile/src/theme/tokens.ts` exports the matching typed token values.
- Component files consume tokens; they do not redefine them.
- If a token is missing, add it centrally and update both files in the same PR.

### Engineering guardrails
1. No hardcoded hex colors, dp spacing, radii, font sizes, elevation, or motion durations in feature components.
2. All user-facing copy comes from i18n keys (`pl` and `en`).
3. Use semantic token names (`colors.textPrimary`) rather than raw palette indexes in components.
4. Every reusable component documents variants and applicable states: default, pressed, focused, disabled, loading, error.
5. Charts must include accessible summaries and non-color encodings.
6. Do not add a new icon library or chart library without team agreement.
7. Do not add paid assets or external font licenses; use Expo-loadable free fonts.
8. Do not use CSS/web APIs or assume DOM availability.
9. Preserve user-entered data through errors and permission interruptions.
10. Do not make medical claims or infer diagnoses from sleep metrics.

### PR / code review checklist
- [ ] Uses approved tokens only; no raw visual values in feature code.
- [ ] `DESIGN.md` and `tokens.ts` remain in sync.
- [ ] All visible copy is localized in Polish and English.
- [ ] Default, pressed, focused, disabled, loading, and error states are covered where applicable.
- [ ] Empty, offline, permission-missing, and insufficient-data states are handled.
- [ ] Touch targets are at least 48 dp.
- [ ] Dynamic type and screen-reader behavior are verified.
- [ ] Reduced motion is respected.
- [ ] Charts have labels, units, and accessible summaries.
- [ ] Night mode has no harsh flashes or unnecessary animation.
- [ ] Morning summary preserves two-second hierarchy.
- [ ] AI insights are separated from measured data and avoid causal claims.
- [ ] iOS and Android layouts have been checked.
- [ ] Typecheck, lint, and relevant tests pass (or omissions are stated).

---

## Appendix A — implementation assumptions

These are design-system defaults, not claims about validated sleep science:
- Sleep Score and recovery labels are product-defined presentation concepts; scoring methodology must be documented by the product/data team.
- Sleep-stage detection accuracy depends on the actual data source and must not be implied by UI polish.
- Smart alarm behavior and microphone/audio processing must follow platform permissions and the product's privacy policy.
- “Sleep debt/bank” requires a documented calculation and explanatory copy before release.
- WCAG contrast ratios are calculated for listed pairs; teams must re-test all final component combinations and states.

## Appendix B — token naming

Use `colors.dark.*` and `colors.light.*` for theme palettes, and shared groups for `brand`, `neutral`, `semantic`, `sleepStage`, `recovery`, `spacing`, `radii`, `typography`, `elevation`, and `motion`. Components should resolve theme colors through a typed theme selector rather than branch on raw hex values.
