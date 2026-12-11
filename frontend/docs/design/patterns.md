# Patterns

## Today / Morning Summary

Order, top to bottom:
1. Safe-area header: "Good morning" and the localized date; optional profile icon.
2. Sleep Score hero card: score (`display`, 36) and the supportive recovery label.
3. Two-column metrics: time asleep (`h2`, 24) and sleep goal; time in bed as a secondary comparison.
4. Hypnogram preview with the stage legend and "See sleep stages".
5. AI morning insight card.
6. Small "How you've been sleeping" trend preview.

Score, time asleep and recovery state must be visible without scrolling on a typical phone. Never place AI prose above those values.

## Sleep Session / Night Mode

- Background `background` in dark; no large white areas. Low-emphasis header "Sleep session" with a close or help action.
- Center: the Start Sleep / Wake Up hero control with elapsed time or the scheduled alarm. Secondary row: ambient sound and snore toggle. Smart alarm summary shows target time and wake window.
- Keep controls static while recording. Never force screen brightness changes without explicit permission. Do not show a live score while the user is trying to sleep.
- Ask for confirmation before ending a session when an accidental stop is plausible.

## Trends and Insights

- Header plus a Day / Week / Month segmented control. Summary metrics: average duration, bedtime consistency, and debt or bank only if the product defines it.
- Chart card with the selected range, units and an accessible summary. AI pattern cards go below measured trends.
- Use cautious language and show sample size and time range. Never present correlation as causation.

## Sleep Log / Manual Entry

- Reached from Trends ("Add a night by hand"), not from a tab.

- Entry list grouped by date. "Add night" opens a bottom sheet. Form order: bedtime, wake time, optional sleep latency and notes, context tags.
- Quick-tag flow is open sheet, tap tags, Save, in under 5 seconds. Validate wake time against bedtime and support sessions that cross midnight. Editing preserves existing values unless explicitly changed.

## Profile and Settings

- Profile summary and sleep goal; smart alarm settings; health integrations with permission status and disconnect controls; language (Polish / English); theme (System / Dark / Light).
- Explain data permissions before invoking an OS permission prompt. Rows show their current value and use accessible switches.

## Heart rate

- Today shows the overnight average, lowest and highest heart rate in bpm, with the time range. Standard: a line chart with min and max marked. Senior: the three numbers as text, no chart. Accessibility: the chart plus a text summary.
- Live heart rate appears only on a dedicated screen and only when the user opens it. It is never shown on the Night screen while recording.
- Describe ranges calmly ("Your heart rate was in your usual range"). Never diagnose.

## Breathing (possible apnea events)

- Wording: "breathing pauses" or "possible breathing pauses". Never "apnea diagnosis" or "you have sleep apnea". Every breathing card offers "Talk to a doctor about this" and explains what the mat can and cannot detect.
- Ordinary nights with pauses use `caution-surface` and `caution-text` with an icon and words, never red.
- `critical-surface` is used only when a breathing alert went unacknowledged and the user chose to escalate those alerts.

## Vibration alarm

- Lives in Night. Shows target wake time, the wake window start and vibration strength as words (Gentle / Medium / Strong), plus a "Test vibration" button.
- When ringing: "Snooze" and "Turn off" are both full-width and at least 64 tall, separated by `space-6`, never side by side at small sizes.

## Family safety

- Setup explains in plain words when contacts are alerted (for example "if no movement is detected for 30 minutes during a session") before any contact is added.
- Escalation always starts with an on-device "Are you OK?" screen and a visible countdown with one large "I'm OK" button, before contacts are notified. The countdown is shown as a number and text, never by animation alone.
- After an alert, show who was notified and when, and a way to tell them everything is fine.
- Uses `critical-surface` / `critical-text` with an alert icon and a text title. This is the only place red-family color appears.

## Variants: Standard, Senior, Accessibility

Every screen and component is designed in three variants side by side.
- **Standard:** the Dark and Light themes, the Display and Text type groups, and the layout tokens as defined.
- **Senior:** the Senior type group (body `senior-body` 20, nothing below `senior-label` 18), targets `senior-min-touch-target` 56 and `senior-touch-target` 64, `senior-card-padding` and `senior-section-gap`. One task per screen, no charts (numbers and sentences instead), and every button has a text label.
- **Accessibility (AAA):** the `dark-hc` and `light-hc` themes (text at least 7:1), `focus-ring` at `focus-ring-width-hc` with `focus-ring-offset`, every state and stage encoded with an icon, pattern or text as well as color, a logical heading order for screen readers, and reduced-motion states shown.

## Screen states

| State | Visual pattern | Required behavior |
|---|---|---|
| Loading | Shape-matched static skeleton | No fake data; reserve layout space |
| Empty | Crescent illustration, explanation, one next action | Explain how to create the first record |
| Error | Plain-language message and retry | Preserve entered data where possible |
| Offline | Cached data and a "Last updated" time | Disable only network-dependent actions |
| Permission missing | Rationale and an explicit "Open settings" or "Allow access" action | Never prompt repeatedly without context |
| Insufficient data | Explain the required history | No AI insight and no misleading trend |

First night shows "Your first night starts here" and a Start Sleep action, never a placeholder score.

## AI-specific UX

- Measured values use standard metric typography and a neutral card. AI observations use the dedicated card with a small "Sleep Nest insight" label on `accent-soft`. Never put AI-generated numbers in the same hierarchy as sensor-derived measurements without an explicit source label.
- Confidence in plain language: "Possible pattern", "Likely linked", "Not enough data yet". Show sample size and window where available ("Based on 12 nights"). Do not invent confidence percentages.
- "Correlates with" is not "causes". Never claim caffeine caused a stage change from observational data.
- Loading: a static skeleton and "Looking for patterns…" with no animated typing. Insufficient data: "A few more nights will help reveal your pattern." AI unavailable: hide the insight or show a neutral fallback; never fabricate one. Recommendations are optional, small and reversible.

## Accessibility

- Contrast: AA for normal text (4.5:1), large text 3:1, AAA (7:1) targeted for primary morning metrics. Test every state: disabled, selected, pressed, error. Re-run contrast tests after any token change.
- Set `accessibilityLabel`, `accessibilityRole` and `accessibilityHint` where useful. Focus order follows reading order; modal focus stays inside the modal.
- Support 200% text scaling without clipping critical actions. Respect reduced motion; avoid flashing and pulsing.
- Test Polish diacritics and screen-reader pronunciation on VoiceOver and TalkBack.

## Engineering rules

1. No hardcoded hex, spacing, radii, font sizes, elevation or motion durations in feature components.
2. All user-facing copy from i18n keys (`pl` and `en`).
3. Semantic token names in components, not raw palette indexes; resolve theme colors through a typed theme selector.
4. Do not add an icon or chart library, paid assets or external font licenses; use Expo-loadable free fonts.
5. No CSS or web APIs and no DOM assumptions.
6. Preserve user-entered data through errors and permission interruptions.
7. Make no medical claims and infer no diagnoses from sleep metrics.
8. Sleep Score, recovery labels, sleep debt and smart alarm behavior need documented product methodology; stage-detection accuracy must never be implied by UI polish.

## Review checklist

- [ ] Approved tokens only; `DESIGN.md` and `tokens.ts` stay in sync.
- [ ] All copy localized in Polish and English.
- [ ] Default, pressed, focused, disabled, loading and error states covered.
- [ ] Empty, offline, permission-missing and insufficient-data states handled.
- [ ] Touch targets at least 48dp; dynamic type and screen readers verified.
- [ ] Reduced motion respected; night mode has no harsh flashes.
- [ ] Morning summary keeps the two-second hierarchy.
- [ ] Charts have labels, units, accessible summaries and non-color encodings.
- [ ] AI insights are separated from measured data and make no causal claims.
- [ ] iOS and Android layouts checked; typecheck, lint and tests pass.
