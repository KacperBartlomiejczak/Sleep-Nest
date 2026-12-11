/**
 * Sleep Nest design tokens.
 * Generated from the Sleep Nest design system (tokens.json, version 1).
 *
 * Variants:
 *   Standard      → theme "dark"    + backgroundGlow
 *   Senior        → theme "dark"    + backgroundGlowSenior, selectedFillSenior, selectedBorderSenior, type.senior
 *   Accessibility → theme "dark-hc" (WCAG AAA: text ≥ 7:1, 3px white focus ring, no motion)
 * Light themes are defined but not used by the current screens.
 */

export const themes = ["dark", "light", "dark-hc", "light-hc"] as const;
export type ThemeId = (typeof themes)[number];
/** Colours that are the same in every theme (brand, data and status). */
export const palette = {
  /** Midnight Navy, the approved brief color. Brand anchor and dark-theme identity; equals background-secondary in the dark theme. Never replace it with colors sampled from the SVG assets. */
  brandMidnight: "#1B1842",
  /** Twilight Violet, the approved brief color. Primary action and selected accent in brand artwork and the light-theme Start Sleep fill. For UI text, links and controls use accent, which is contrast-tested per theme. */
  brandViolet: "#6C5CE7",
  /** Soft Lavender, the approved brief color. Soft brand tint and dark-theme high emphasis; equals light surface-selected and accent-soft. */
  brandLavender: "#EAE6FF",
  /** Sapphire start of the primary gradient and the blue half of the midnight system. */
  brandSapphire: "#3568FF",
  /** Indigo end of the primary gradient family; the logo stays brand-violet. */
  brandIris: "#5B4BFF",
  /** Secondary accent and muted highlight, mainly in the dark theme. */
  brandLilac: "#B8ADEE",
  /** Lunar Dawn warm dark surface accent. Wake Up fill in dark theme; equals dark accent-soft. */
  brandPlum: "#342C58",
  /** Warm morning accent for sunrise moments and supporting highlights. Never a warning or error color and never a replacement for violet. */
  brandDawn: "#E8B9A7",
  /** Light-theme warm accent for text or icons where the dawn tone is needed on ivory or white grounds. */
  brandDawnDeep: "#8A514A",
  /** Text on the darkest surfaces only. Never a large page background. */
  neutral0: "#FFFFFF",
  /** Warm ivory light page background. */
  neutral50: "#F8F6F2",
  /** Light raised surface. */
  neutral100: "#F0ECF3",
  /** Light borders and dividers. */
  neutral200: "#E3DDEB",
  /** Disabled and tertiary marks on light surfaces. */
  neutral300: "#C9C1D5",
  /** Muted text; verify contrast against each surface before use. */
  neutral500: "#8C849D",
  /** Secondary text on light surfaces. */
  neutral600: "#6D657E",
  /** Strong secondary text on light surfaces. */
  neutral700: "#514A65",
  /** Light-theme primary text. */
  neutral800: "#302A49",
  /** Deepest text color and dark surface; dark ink on dark-theme accent fills. */
  neutral950: "#171329",
  /** Saved, permission granted, goal reached. Pair with a check icon or word. */
  success: "#4F9A83",
  /** Caution or incomplete setup. Pair with an icon or word. */
  warning: "#B77943",
  /** Actual failure or destructive confirmation only. Never for low sleep. */
  error: "#C81E3A",
  /** Neutral informational state. */
  info: "#6C78B8",
  /** Light success container. */
  successSoft: "#DDEFE8",
  /** Light warning container. */
  warningSoft: "#F5E7D8",
  /** Light error container. */
  errorSoft: "#F4E1E4",
  /** Light info container. */
  infoSoft: "#E5E8F7",
  /** Awake band in the hypnogram. Always with the label Awake and a dotted or short-hatch pattern; never hue alone. */
  stageAwake: "#E6A36F",
  /** REM band in the hypnogram. Always with the label REM and a diagonal hatch. */
  stageRem: "#A78BFA",
  /** Light sleep band in the hypnogram. Always with the label Light; solid fill. */
  stageLight: "#69AFC0",
  /** Deep sleep band in the hypnogram. Always with the label Deep and a dense hatch. */
  stageDeep: "#465A9B",
  /** Optimal state, copy direction: a restorative night. Pair with the word, never color alone. */
  recoveryOptimal: "#65A88D",
  /** Fair state, copy direction: a little less rest than usual. Supportive amber, not a warning. */
  recoveryFair: "#C49A69",
  /** Low / needs rest state, copy direction: take today at your own pace. Lavender-amber, never alarm red. */
  recoveryLow: "#B58BA8",
} as const;
/** One themed colour role, documented once. */
export interface ThemeColors {
  /** Screen canvas base colour. Dark is deep midnight blue under background-glow; dark-hc is #040712 under background-glow-hc; light is warm ivory. */
  background: string;
  /** Secondary canvas bands and section transitions. */
  backgroundSecondary: string;
  /** Unselected card and control-track fill. Pair with surface-border and surface-highlight. Text-primary 16.6:1, text-tertiary 6.5:1 on it in dark; text-tertiary 12.5:1 in dark-hc. */
  surface: string;
  /** Floating card, menu, modal and sheet surface (levels 2 and 3). In dark, separate by tone and border, not shadow. */
  surfaceElevated: string;
  /** Disabled fills and static skeleton base. */
  surfaceSunken: string;
  /** Solid selected / pressed fill where a gradient cannot be used (pressed list rows, the dark-hc selected fill). Use selected-fill on option cards and segmented pills. */
  surfaceSelected: string;
  /** Main text and primary morning metrics: 18.1:1 on background and 17.0:1 on surface in dark; 19.0:1 in dark-hc. */
  textPrimary: string;
  /** Supporting text and ghost button labels: 11.5:1 on background in dark, 16.3:1 in dark-hc. */
  textSecondary: string;
  /** Muted text: metadata and unselected tab labels. 7.2:1 on background and 6.7:1 on surface in dark; 12.9:1 on surface in dark-hc. */
  textTertiary: string;
  /** Disabled controls only, on button-disabled-fill. Exempt from the contrast floor in Standard and Senior; dark-hc keeps 9.5:1 and adds a lock icon and the word “(unavailable)”. */
  textDisabled: string;
  /** Ink on accent fills (switch thumbs, selected chips). For the primary button use button-primary-text. */
  textOnAccent: string;
  /** Sapphire interaction colour: links, switches when on, selected borders, connection icons. 7.3:1 on background in dark, 11.7:1 in dark-hc. */
  accent: string;
  /** Pressed state of accent marks and fills. */
  accentPressed: string;
  /** Flat sapphire tint for small marks such as icon discs. Selected cards use selected-fill. */
  accentSoft: string;
  /** Control boundary for inputs and Senior cards: 3.9:1 on background in dark, 5.3:1 in dark-hc (meets 3:1 for UI components). */
  border: string;
  /** Hairlines and decorative card outlines. Never the only boundary of a control. */
  divider: string;
  /** Scrim color: 48% opacity in dark, 32% in light. */
  overlay: string;
  /** Text fields and time picker trigger fill. */
  inputBackground: string;
  /** Placeholder text in inputs. High-contrast themes (dark-hc, light-hc) use values checked at 7:1 or more for text. */
  placeholder: string;
  /** Deep crimson container for real safety alerts only (no-movement escalation, unacknowledged breathing alert). */
  criticalSurface: string;
  /** Text, icon and outline on critical-surface. Always paired with an alert icon and a plain-language title. Never a pastel pink. */
  criticalText: string;
  /** Container for things worth checking that are not emergencies, such as possible breathing pauses or a mat that went offline overnight. */
  cautionSurface: string;
  /** Text and icon on caution-surface, paired with an icon and words. */
  cautionText: string;
  /** Keyboard focus outline: 2px #93C5FD in Standard and Senior, 3px white in dark-hc, always with a 2px offset. Safety alert buttons use button-danger-focus. */
  focusRing: string;
  /** Validation error text and icon below a form field: 8.5:1 on background in dark, 8.8:1 in dark-hc. Always paired with an alert icon and a sentence that says how to fix it. */
  errorText: string;
  /** Confirmation text and icon below a valid form field ("Saved", "Looks good"). Always paired with a check icon. */
  successText: string;
  /** Primary button: sapphire-to-indigo in Standard and Senior (white label 4.6–5.4:1); ice-blue gradient with #050812 ink in dark-hc (13.5–16.2:1), plus a 2px white border on hover. */
  buttonPrimaryFill: string;
  /** Primary hover fill. */
  buttonPrimaryHover: string;
  /** Primary pressed fill (dark-hc adds a 2px inset ink line). */
  buttonPrimaryPressed: string;
  /** Primary label and icon. */
  buttonPrimaryText: string;
  /** Primary inner top edge plus soft blue glow (box-shadow). */
  buttonPrimaryHighlight: string;
  /** Secondary button fill, navy to match the canvas. */
  buttonSecondaryFill: string;
  /** Secondary border: 1px, 2px in high contrast. */
  buttonSecondaryBorder: string;
  /** Secondary button label and icon. */
  buttonSecondaryText: string;
  /** Secondary hover fill. */
  buttonSecondaryHover: string;
  /** Secondary pressed fill. */
  buttonSecondaryPressed: string;
  /** Ghost / tertiary label. Underlined in high contrast. Never link blue. */
  buttonGhostText: string;
  /** Ghost hover fill. */
  buttonGhostHover: string;
  /** Ghost pressed fill. */
  buttonGhostPressed: string;
  /** Safety alert / emergency button: deep crimson. White label 5.7:1 in dark; in dark-hc a crimson gradient with a 2px #FF94A6 border, white label 7.8–11:1. */
  buttonDangerFill: string;
  /** Safety alert hover fill (dark-hc border turns white). */
  buttonDangerHover: string;
  /** Safety alert pressed fill. */
  buttonDangerPressed: string;
  /** Focus ring on safety alert buttons: 2px (3px in dark-hc), 2px offset. */
  buttonDangerFocus: string;
  /** Disabled button fill. Border #1C2640 (dark) or 1.5px dashed #7D8AAF with lock and “(unavailable)” (dark-hc). */
  buttonDisabledFill: string;
  /** Disabled label. */
  buttonDisabledText: string;
  /** Ambient midnight-blue glow layered over background. Standard: top glow plus a faint indigo depth glow. dark-hc: deeper sapphire top glow; white text stays 14.3:1 and text-secondary 11.4:1 even at its brightest point (#12275C). */
  backgroundGlow: string;
  /** Senior: calmer vertical gradient for legibility, layered over background. */
  backgroundGlowSenior: string;
  /** Unselected card and control-track border: 1px in Standard and Senior, 2px in dark-hc. */
  surfaceBorder: string;
  /** Top inner specular edge on unselected cards (box-shadow). */
  surfaceHighlight: string;
  /** Selected segmented pill and option card: sapphire-to-indigo. Senior uses selected-fill-senior. White text 9.0:1 in dark, 13.6:1 in dark-hc. */
  selectedFill: string;
  /** Senior selected stacked card fill. */
  selectedFillSenior: string;
  /** Selected border: 1.5px Standard, 2px #7CA8FF Senior, 2.5px dark-hc. */
  selectedBorder: string;
  /** Senior selected border (2px). */
  selectedBorderSenior: string;
  /** Specular edge and soft blue glow on selected items (box-shadow). */
  selectedGlow: string;
  /** Text on selected-fill. */
  selectedText: string;
  /** Active bars and icons on selected-fill: 5.0:1 on the sapphire start in dark. */
  selectedIcon: string;
  /** “Selected” pill with a check, shown on the chosen option in Senior and dark-hc. */
  selectedBadge: string;
  /** Text and check on selected-badge: 15.1:1. */
  selectedBadgeText: string;
}
/** Themed colours: pick one with colors[theme]. Values may be hex, rgba(), CSS gradients or box-shadow strings. */
export const colors: Record<ThemeId, ThemeColors> = {
  "dark": {
    background: "#060A16",
    backgroundSecondary: "#0C1838",
    surface: "#10172B",
    surfaceElevated: "#16203A",
    surfaceSunken: "#070C1A",
    surfaceSelected: "#1B2A55",
    textPrimary: "#F4F4FA",
    textSecondary: "#C6C4DC",
    textTertiary: "#9C9AB3",
    textDisabled: "#56607E",
    textOnAccent: "#060A16",
    accent: "#6B9BFF",
    accentPressed: "#4F84F5",
    accentSoft: "#172447",
    border: "#5E6E9C",
    divider: "rgba(125, 162, 255, 0.16)",
    overlay: "#03050C",
    inputBackground: "#0A1022",
    placeholder: "#9C9AB3",
    criticalSurface: "#2A0C14",
    criticalText: "#FF6B81",
    cautionSurface: "#3A2A1A",
    cautionText: "#F5CDA3",
    focusRing: "#93C5FD",
    errorText: "#FF8599",
    successText: "#9EDCC6",
    buttonPrimaryFill: "linear-gradient(135deg, #3568FF 0%, #5B4BFF 100%)",
    buttonPrimaryHover: "linear-gradient(135deg, #4B7BFF 0%, #6D5FFF 100%)",
    buttonPrimaryPressed: "linear-gradient(135deg, #2753D9 0%, #4838DB 100%)",
    buttonPrimaryText: "#FFFFFF",
    buttonPrimaryHighlight: "inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 6px 20px rgba(53, 104, 255, 0.30)",
    buttonSecondaryFill: "#131C33",
    buttonSecondaryBorder: "rgba(125, 162, 255, 0.24)",
    buttonSecondaryText: "#F2F2FA",
    buttonSecondaryHover: "#1A2542",
    buttonSecondaryPressed: "#0E1528",
    buttonGhostText: "#C6C4DC",
    buttonGhostHover: "#131C33",
    buttonGhostPressed: "#0E1528",
    buttonDangerFill: "#C81E3A",
    buttonDangerHover: "#DE2645",
    buttonDangerPressed: "#A3162E",
    buttonDangerFocus: "#FDA4AF",
    buttonDisabledFill: "#0C1222",
    buttonDisabledText: "#56607E",
    backgroundGlow: "radial-gradient(circle at 85% 25%, rgba(79, 70, 229, 0.14), transparent 55%), radial-gradient(ellipse 90% 48% at 50% -8%, #162E6E 0%, #0C1838 42%, #060A16 100%)",
    backgroundGlowSenior: "linear-gradient(180deg, #0E1B3D 0%, #070C1A 55%, #060A16 100%)",
    surfaceBorder: "rgba(125, 162, 255, 0.16)",
    surfaceHighlight: "inset 0 1px 0 rgba(255, 255, 255, 0.05)",
    selectedFill: "linear-gradient(135deg, #21439C 0%, #3E389E 100%)",
    selectedFillSenior: "linear-gradient(135deg, #1B3885 0%, #322E85 100%)",
    selectedBorder: "#6B9BFF",
    selectedBorderSenior: "#7CA8FF",
    selectedGlow: "inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 4px 18px rgba(42, 102, 255, 0.28)",
    selectedText: "#FFFFFF",
    selectedIcon: "#93C5FD",
    selectedBadge: "#DCE8FF",
    selectedBadgeText: "#08112B",
  },
  "light": {
    background: "#F8F6F2",
    backgroundSecondary: "#F0ECF3",
    surface: "#FFFFFF",
    surfaceElevated: "#FFFFFF",
    surfaceSunken: "#EDE8F0",
    surfaceSelected: "#EAE6FF",
    textPrimary: "#302A49",
    textSecondary: "#514A65",
    textTertiary: "#6D657E",
    textDisabled: "#8C849D",
    textOnAccent: "#FFFFFF",
    accent: "#2753D9",
    accentPressed: "#1D4ED8",
    accentSoft: "#EAE6FF",
    border: "#E3DDEB",
    divider: "#E3DDEB",
    overlay: "#171329",
    inputBackground: "#FFFFFF",
    placeholder: "#8C849D",
    criticalSurface: "#F4E1E4",
    criticalText: "#7E2633",
    cautionSurface: "#F5E7D8",
    cautionText: "#6E4419",
    focusRing: "#1D4ED8",
    errorText: "#8E2F3C",
    successText: "#2C6652",
    buttonPrimaryFill: "linear-gradient(135deg, #2753D9 0%, #4838DB 100%)",
    buttonPrimaryHover: "linear-gradient(135deg, #1D4ED8 0%, #3D2FC4 100%)",
    buttonPrimaryPressed: "linear-gradient(135deg, #1A3FB0 0%, #3326A8 100%)",
    buttonPrimaryText: "#FFFFFF",
    buttonPrimaryHighlight: "inset 0 1px 0 rgba(255, 255, 255, 0.25)",
    buttonSecondaryFill: "#FFFFFF",
    buttonSecondaryBorder: "#C9C1D5",
    buttonSecondaryText: "#302A49",
    buttonSecondaryHover: "#F0ECF3",
    buttonSecondaryPressed: "#E3DDEB",
    buttonGhostText: "#514A65",
    buttonGhostHover: "#F0ECF3",
    buttonGhostPressed: "#E3DDEB",
    buttonDangerFill: "#C81E3A",
    buttonDangerHover: "#A3162E",
    buttonDangerPressed: "#7A0D20",
    buttonDangerFocus: "#991129",
    buttonDisabledFill: "#EDE8F0",
    buttonDisabledText: "#8C849D",
    backgroundGlow: "none",
    backgroundGlowSenior: "none",
    surfaceBorder: "#E3DDEB",
    surfaceHighlight: "none",
    selectedFill: "#E4ECFF",
    selectedFillSenior: "#E4ECFF",
    selectedBorder: "#2753D9",
    selectedBorderSenior: "#2753D9",
    selectedGlow: "none",
    selectedText: "#08112B",
    selectedIcon: "#2753D9",
    selectedBadge: "#08112B",
    selectedBadgeText: "#FFFFFF",
  },
  "dark-hc": {
    background: "#040712",
    backgroundSecondary: "#091330",
    surface: "#0C142B",
    surfaceElevated: "#111B38",
    surfaceSunken: "#080D1E",
    surfaceSelected: "#16337A",
    textPrimary: "#FFFFFF",
    textSecondary: "#DCE6FF",
    textTertiary: "#D6E0FA",
    textDisabled: "#B5B3CC",
    textOnAccent: "#050812",
    accent: "#B5CEFF",
    accentPressed: "#D0E0FF",
    accentSoft: "#16337A",
    border: "#7C95D6",
    divider: "#3B4F86",
    overlay: "#020308",
    inputBackground: "#080D1E",
    placeholder: "#D6E0FA",
    criticalSurface: "#2A0A12",
    criticalText: "#FF94A6",
    cautionSurface: "#3A2A1A",
    cautionText: "#FFDDB8",
    focusRing: "#FFFFFF",
    errorText: "#FF94A6",
    successText: "#BDEEDC",
    buttonPrimaryFill: "linear-gradient(135deg, #DCE8FF 0%, #C2D4FF 100%)",
    buttonPrimaryHover: "linear-gradient(135deg, #E8F0FF 0%, #D2E0FF 100%)",
    buttonPrimaryPressed: "linear-gradient(135deg, #C2D4FF 0%, #AFC6FF 100%)",
    buttonPrimaryText: "#050812",
    buttonPrimaryHighlight: "none",
    buttonSecondaryFill: "#0C142B",
    buttonSecondaryBorder: "#B5CEFF",
    buttonSecondaryText: "#FFFFFF",
    buttonSecondaryHover: "#16337A",
    buttonSecondaryPressed: "#080D1E",
    buttonGhostText: "#E6E4F7",
    buttonGhostHover: "#16337A",
    buttonGhostPressed: "#0C142B",
    buttonDangerFill: "linear-gradient(135deg, #A3122B 0%, #7A0C20 100%)",
    buttonDangerHover: "linear-gradient(135deg, #B8173A 0%, #8E0F27 100%)",
    buttonDangerPressed: "linear-gradient(135deg, #7A0C20 0%, #5E0918 100%)",
    buttonDangerFocus: "#FFFFFF",
    buttonDisabledFill: "#080D1E",
    buttonDisabledText: "#B5B3CC",
    backgroundGlow: "radial-gradient(ellipse 90% 48% at 50% -8%, #12275C 0%, #091330 45%, #040712 100%)",
    backgroundGlowSenior: "none",
    surfaceBorder: "#7C95D6",
    surfaceHighlight: "none",
    selectedFill: "linear-gradient(135deg, #16337A 0%, #262578 100%)",
    selectedFillSenior: "linear-gradient(135deg, #16337A 0%, #262578 100%)",
    selectedBorder: "#B5CEFF",
    selectedBorderSenior: "#B5CEFF",
    selectedGlow: "none",
    selectedText: "#FFFFFF",
    selectedIcon: "#FFFFFF",
    selectedBadge: "#E6EEFF",
    selectedBadgeText: "#050812",
  },
  "light-hc": {
    background: "#FBFAF7",
    backgroundSecondary: "#F0ECF3",
    surface: "#FFFFFF",
    surfaceElevated: "#FFFFFF",
    surfaceSunken: "#EDE8F0",
    surfaceSelected: "#E4DEFF",
    textPrimary: "#171329",
    textSecondary: "#2A2442",
    textTertiary: "#3E3858",
    textDisabled: "#6D657E",
    textOnAccent: "#FFFFFF",
    accent: "#1E3A8A",
    accentPressed: "#172F6E",
    accentSoft: "#EAE6FF",
    border: "#5E5772",
    divider: "#8C849D",
    overlay: "#171329",
    inputBackground: "#FFFFFF",
    placeholder: "#3E3858",
    criticalSurface: "#F4E1E4",
    criticalText: "#6A1C28",
    cautionSurface: "#F5E7D8",
    cautionText: "#5A3610",
    focusRing: "#171329",
    errorText: "#6A1C28",
    successText: "#1D4A3B",
    buttonPrimaryFill: "#1E3A8A",
    buttonPrimaryHover: "#172F6E",
    buttonPrimaryPressed: "#12245A",
    buttonPrimaryText: "#FFFFFF",
    buttonPrimaryHighlight: "none",
    buttonSecondaryFill: "#FFFFFF",
    buttonSecondaryBorder: "#302A49",
    buttonSecondaryText: "#171329",
    buttonSecondaryHover: "#F0ECF3",
    buttonSecondaryPressed: "#E3DDEB",
    buttonGhostText: "#171329",
    buttonGhostHover: "#F0ECF3",
    buttonGhostPressed: "#E3DDEB",
    buttonDangerFill: "#991129",
    buttonDangerHover: "#7A0D20",
    buttonDangerPressed: "#5C0A18",
    buttonDangerFocus: "#171329",
    buttonDisabledFill: "#EDE8F0",
    buttonDisabledText: "#514A65",
    backgroundGlow: "none",
    backgroundGlowSenior: "none",
    surfaceBorder: "#5E5772",
    surfaceHighlight: "none",
    selectedFill: "#DCE8FF",
    selectedFillSenior: "#DCE8FF",
    selectedBorder: "#1E3A8A",
    selectedBorderSenior: "#1E3A8A",
    selectedGlow: "none",
    selectedText: "#08112B",
    selectedIcon: "#1E3A8A",
    selectedBadge: "#08112B",
    selectedBadgeText: "#FFFFFF",
  },
};
export const fontFamily = {
  display: "\"Nunito\", system-ui, sans-serif",
  body: "\"Nunito Sans\", system-ui, sans-serif",
} as const;
export interface TextStyle {
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
  letterSpacing: string;
}
/** Type scale, grouped as in the design system. Senior is its own group. */
export const type = {
  display: {
    /** Morning hero number (the sleep score) and rare titles. */
    display: { fontFamily: "\"Nunito\", system-ui, sans-serif", fontSize: "36px", lineHeight: "44px", fontWeight: 700, letterSpacing: "-0.6px" },
    /** Screen title. */
    h1: { fontFamily: "\"Nunito\", system-ui, sans-serif", fontSize: "30px", lineHeight: "38px", fontWeight: 700, letterSpacing: "-0.4px" },
    /** Section heading; time asleep value on Today. */
    h2: { fontFamily: "\"Nunito\", system-ui, sans-serif", fontSize: "24px", lineHeight: "32px", fontWeight: 700, letterSpacing: "-0.2px" },
    /** Card heading and dialog title. */
    h3: { fontFamily: "\"Nunito\", system-ui, sans-serif", fontSize: "20px", lineHeight: "28px", fontWeight: 700, letterSpacing: "0" },
  },
  text: {
    /** List and card title. */
    title: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "18px", lineHeight: "26px", fontWeight: 700, letterSpacing: "0" },
    /** Main body text. */
    body: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "16px", lineHeight: "24px", fontWeight: 400, letterSpacing: "0" },
    /** Emphasis, button labels and list row titles. */
    bodyMedium: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "16px", lineHeight: "24px", fontWeight: 600, letterSpacing: "0" },
    /** Supporting text. */
    bodySmall: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "14px", lineHeight: "20px", fontWeight: 400, letterSpacing: "0" },
    /** Field labels, chip text and chart labels. */
    label: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "13px", lineHeight: "18px", fontWeight: 600, letterSpacing: "0.1px" },
    /** Metadata and list row supporting lines. */
    caption: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "12px", lineHeight: "16px", fontWeight: 500, letterSpacing: "0.1px" },
    /** Non-essential chart annotation and tab bar labels only. */
    micro: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "11px", lineHeight: "14px", fontWeight: 600, letterSpacing: "0.2px" },
  },
  senior: {
    /** Senior: the one headline number on a screen (sleep score, time asleep). Nunito. */
    seniorDisplay: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "44px", lineHeight: "52px", fontWeight: 700, letterSpacing: "-0.4px" },
    /** Senior: screen title. Nunito. */
    seniorH1: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "32px", lineHeight: "40px", fontWeight: 700, letterSpacing: "-0.2px" },
    /** Senior: section and card heading. Nunito. */
    seniorH2: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "26px", lineHeight: "34px", fontWeight: 700, letterSpacing: "0" },
    /** Senior: list row and card title. */
    seniorTitle: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "22px", lineHeight: "30px", fontWeight: 700, letterSpacing: "0" },
    /** Senior: all body text. Never smaller in the Senior variant. */
    seniorBody: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "20px", lineHeight: "30px", fontWeight: 400, letterSpacing: "0" },
    /** Senior: button labels, emphasis and tab labels. */
    seniorBodyMedium: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "20px", lineHeight: "30px", fontWeight: 600, letterSpacing: "0" },
    /** Senior: field labels, metadata, timestamps. The smallest text allowed in the Senior variant. */
    seniorLabel: { fontFamily: "\"Nunito Sans\", system-ui, sans-serif", fontSize: "18px", lineHeight: "26px", fontWeight: 600, letterSpacing: "0" },
  },
} as const satisfies Record<string, Record<string, TextStyle>>;
export const spacing = {
  /** No gap. */
  space0: "0",
  /** Tight icon-to-label gaps. */
  space1: "4px",
  /** Small gaps inside controls. */
  space2: "8px",
  /** Card inner gap (card gap 12) and chip horizontal padding. */
  space3: "12px",
  /** Card padding and list row horizontal padding. */
  space4: "16px",
  /** Compact screen inset, button and sheet horizontal padding, hero card padding. */
  space5: "20px",
  /** Wide screen inset, section gap and dialog padding. */
  space6: "24px",
  /** Larger grouping gaps. */
  space8: "32px",
  /** Large separations. */
  space10: "40px",
  /** Extra-large separations. */
  space12: "48px",
  /** Screen-level breathing room. */
  space16: "64px",
  /** Largest vertical rhythm step. */
  space20: "80px",
} as const;
export const radius = {
  /** Small tags and compact inputs. */
  radiusXs: "8px",
  /** Ghost buttons, list row surfaces and snackbars. */
  radiusSm: "12px",
  /** Standard cards, primary and secondary buttons, icon buttons, time picker trigger. */
  radiusMd: "16px",
  /** Hero cards, dialogs and bottom sheet top corners. */
  radiusLg: "24px",
  /** Large organic panels. */
  radiusXl: "32px",
  /** Chips, segmented control and goal bar. */
  radiusPill: "999px",
  /** Circular controls such as the Start Sleep hero button. */
  radiusCircle: "999px",
} as const;
export const layout = {
  /** Horizontal screen inset on compact phones. */
  screenInsetCompact: "20px",
  /** Horizontal screen inset when available width is at least 400dp. */
  screenInsetWide: "24px",
  /** Centered content cap on large screens; also snackbar max width. */
  contentMaxWidth: "560px",
  /** Standard vertical gap between sections. */
  sectionGap: "24px",
  /** Standard card internal padding. */
  cardPadding: "16px",
  /** Hero card internal padding. */
  heroCardPadding: "20px",
  /** Minimum interactive target in both axes. */
  minTouchTarget: "48px",
  /** Preferred bedtime primary control size. */
  nightTouchTarget: "64px",
  /** Full hit target of the Start Sleep / Wake Up hero button. */
  heroTouchTarget: "176px",
  /** Senior: smallest tappable control, both axes. */
  seniorMinTouchTarget: "56px",
  /** Senior: default height for buttons, list rows, chips and tab items. */
  seniorTouchTarget: "64px",
  /** Senior: card padding. */
  seniorCardPadding: "24px",
  /** Senior: gap between sections; one idea per section. */
  seniorSectionGap: "32px",
  /** Focus outline width in standard themes. */
  focusRingWidth: "2px",
  /** Focus outline width in high-contrast themes. */
  focusRingWidthHc: "3px",
  /** Gap between a control and its focus outline. */
  focusRingOffset: "2px",
} as const;
/** Elevation. Values differ per theme; themes without a value fall back to dark. */
export const shadow = {
  /** Level 1, standard card. Light theme only; dark uses surface tone plus border. */
  shadow1: {"dark": "none", "light": "0 1px 3px rgba(23,19,41,0.06)", "dark-hc": "none", "light-hc": "0 1px 3px rgba(23,19,41,0.06)"},
  /** Level 2, floating card or menu. Light theme only. */
  shadow2: {"dark": "none", "light": "0 4px 12px rgba(23,19,41,0.10)", "dark-hc": "none", "light-hc": "0 4px 12px rgba(23,19,41,0.10)"},
  /** Level 3, modal or sheet. Light theme only; never raise shadow opacity in dark to fake elevation. */
  shadow3: {"dark": "none", "light": "0 8px 24px rgba(23,19,41,0.16)", "dark-hc": "none", "light-hc": "0 8px 24px rgba(23,19,41,0.16)"},
} as const;

/** The three Sleep Nest display modes and the theme each one uses. */
export const modes = {
  standard: { theme: 'dark', background: colors.dark.backgroundGlow, selectedFill: colors.dark.selectedFill, selectedBorder: colors.dark.selectedBorder },
  senior: { theme: 'dark', background: colors.dark.backgroundGlowSenior, selectedFill: colors.dark.selectedFillSenior, selectedBorder: colors.dark.selectedBorderSenior },
  accessibility: { theme: 'dark-hc', background: colors['dark-hc'].backgroundGlow, selectedFill: colors['dark-hc'].selectedFill, selectedBorder: colors['dark-hc'].selectedBorder },
} as const satisfies Record<string, { theme: ThemeId; background: string; selectedFill: string; selectedBorder: string }>;
export type ModeId = keyof typeof modes;

/** Motion: Emil-style press and Apple-style settle. Respect prefers-reduced-motion (Accessibility mode always uses `none`). */
export const motion = {
  easeOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
  pressScale: 0.98,
  pressDuration: '120ms',
  thumbSlide: '240ms',
  colorFade: '160ms',
} as const;

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

/** CSS custom properties for one theme, e.g. `--sn-background`, `--sn-selected-fill`. */
export function cssVars(theme: ThemeId): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [k, v] of Object.entries(palette)) vars[`--sn-${kebab(k)}`] = v;
  for (const [k, v] of Object.entries(colors[theme])) vars[`--sn-${kebab(k)}`] = v;
  for (const [k, v] of Object.entries(spacing)) vars[`--sn-${kebab(k)}`] = v;
  for (const [k, v] of Object.entries(radius)) vars[`--sn-${kebab(k)}`] = v;
  return vars;
}

export const tokens = { themes, palette, colors, fontFamily, type, spacing, radius, layout, shadow, modes, motion } as const;
export default tokens;
