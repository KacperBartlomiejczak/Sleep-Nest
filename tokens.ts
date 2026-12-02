/**
 * Sleep Nest design tokens
 * Source of truth: DESIGN.md (Lunar Dawn, v1.0.0).
 * Use semantic tokens in components; do not hardcode visual values.
 */
export const brand = {
  midnight: '#1B1842',
  violet: '#6C5CE7',
  lavender: '#EAE6FF',
  lilac: '#B8ADEE',
  plum: '#342C58',
  dawn: '#E8B9A7',
  dawnDeep: '#8A514A',
} as const;

export const neutral = {
  0: '#FFFFFF',
  50: '#F8F6F2',
  100: '#F0ECF3',
  200: '#E3DDEB',
  300: '#C9C1D5',
  500: '#8C849D',
  600: '#6D657E',
  700: '#514A65',
  800: '#302A49',
  950: '#171329',
} as const;

export const semantic = {
  success: '#4F9A83',
  warning: '#B77943',
  error: '#B85F68',
  info: '#6C78B8',
  successSoft: '#DDEFE8',
  warningSoft: '#F5E7D8',
  errorSoft: '#F4E1E4',
  infoSoft: '#E5E8F7',
} as const;

export const sleepStage = {
  awake: '#E6A36F',
  rem: '#A78BFA',
  light: '#69AFC0',
  deep: '#465A9B',
} as const;

export const recovery = {
  optimal: '#65A88D',
  fair: '#C49A69',
  low: '#B58BA8',
} as const;

export const colors = {
  dark: {
    background: '#171329',
    backgroundSecondary: '#1B1842',
    surface: '#25203D',
    surfaceElevated: '#302A49',
    surfaceSunken: '#141123',
    surfaceSelected: '#3B3262',
    textPrimary: '#F8F5FF',
    textSecondary: '#C5BDD9',
    textTertiary: '#A49ABF',
    textDisabled: '#756D8D',
    textOnAccent: '#FFFFFF',
    accent: '#9A8AF5',
    accentPressed: '#8170E8',
    accentSoft: '#342C58',
    border: '#403858',
    divider: '#342E4A',
    overlay: '#0B0915',
    inputBackground: '#211C37',
    placeholder: '#A49ABF',
  },
  light: {
    background: '#F8F6F2',
    backgroundSecondary: '#F0ECF3',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    surfaceSunken: '#EDE8F0',
    surfaceSelected: '#EAE6FF',
    textPrimary: '#302A49',
    textSecondary: '#514A65',
    textTertiary: '#6D657E',
    textDisabled: '#8C849D',
    textOnAccent: '#FFFFFF',
    accent: '#5948D6',
    accentPressed: '#4939BF',
    accentSoft: '#EAE6FF',
    border: '#E3DDEB',
    divider: '#E3DDEB',
    overlay: '#171329',
    inputBackground: '#FFFFFF',
    placeholder: '#8C849D',
  },
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
} as const;

export const radii = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 999,
  circle: 999,
} as const;

export const typography = {
  fontFamily: {
    display: 'Nunito',
    body: 'Nunito Sans',
    fallback: 'System',
  },
  styles: {
    display: { fontFamily: 'Nunito', fontSize: 36, lineHeight: 44, fontWeight: '700', letterSpacing: -0.6 },
    h1: { fontFamily: 'Nunito', fontSize: 30, lineHeight: 38, fontWeight: '700', letterSpacing: -0.4 },
    h2: { fontFamily: 'Nunito', fontSize: 24, lineHeight: 32, fontWeight: '700', letterSpacing: -0.2 },
    h3: { fontFamily: 'Nunito', fontSize: 20, lineHeight: 28, fontWeight: '700', letterSpacing: 0 },
    title: { fontFamily: 'Nunito Sans', fontSize: 18, lineHeight: 26, fontWeight: '700', letterSpacing: 0 },
    body: { fontFamily: 'Nunito Sans', fontSize: 16, lineHeight: 24, fontWeight: '400', letterSpacing: 0 },
    bodyMedium: { fontFamily: 'Nunito Sans', fontSize: 16, lineHeight: 24, fontWeight: '600', letterSpacing: 0 },
    bodySmall: { fontFamily: 'Nunito Sans', fontSize: 14, lineHeight: 20, fontWeight: '400', letterSpacing: 0 },
    label: { fontFamily: 'Nunito Sans', fontSize: 13, lineHeight: 18, fontWeight: '600', letterSpacing: 0.1 },
    caption: { fontFamily: 'Nunito Sans', fontSize: 12, lineHeight: 16, fontWeight: '500', letterSpacing: 0.1 },
    micro: { fontFamily: 'Nunito Sans', fontSize: 11, lineHeight: 14, fontWeight: '600', letterSpacing: 0.2 },
  },
  tabularNumbers: ['tabular-nums'],
  dynamicType: {
    allowFontScaling: true,
    testScales: [1, 1.3, 2],
  },
} as const;

export const elevation = {
  level0: {
    ios: { shadowColor: 'transparent', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0, shadowRadius: 0 },
    android: 0,
  },
  level1: {
    ios: { shadowColor: '#171329', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 3 },
    android: 1,
  },
  level2: {
    ios: { shadowColor: '#171329', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.10, shadowRadius: 12 },
    android: 3,
  },
  level3: {
    ios: { shadowColor: '#171329', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.16, shadowRadius: 24 },
    android: 6,
  },
  level4: {
    ios: { shadowColor: 'transparent', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0, shadowRadius: 0 },
    android: 0,
  },
} as const;

export const motion = {
  duration: {
    instant: 0,
    fast: 120,
    standard: 220,
    gentle: 360,
    slow: 520,
    breath: 4000,
  },
  easing: {
    standard: [0.22, 1, 0.36, 1],
    enter: [0.16, 1, 0.3, 1],
    exit: [0.4, 0, 1, 1],
    breathing: 'ease-in-out',
  },
  reducedMotion: {
    opacityFade: 100,
    disableSpatialTransitions: true,
    disableBreathing: true,
    disableChartDraw: true,
  },
} as const;

export const layout = {
  screenInsetCompact: 20,
  screenInsetWide: 24,
  wideBreakpoint: 400,
  contentMaxWidth: 560,
  sectionGap: 24,
  cardPadding: 16,
  heroCardPadding: 20,
  bottomSafeAreaPadding: 8,
  minTouchTarget: 48,
  preferredNightTouchTarget: 64,
  bottomDenseContentClearance: 80,
} as const;

export const components = {
  button: { height: 52, ghostHeight: 48, radius: 16, horizontalPadding: 20, minWidth: 48 },
  iconButton: { size: 48, radius: 16, iconSize: 20, largeIconSize: 24, spinnerSize: 18 },
  sleepHero: { outerDiameter: 176, innerDiameter: 144, crescentStroke: 8 },
  timePicker: { minHeight: 56, radius: 16, timeFontSize: 20 },
  chip: { height: 40, horizontalPadding: 12, iconSize: 16, radius: 999 },
  listRow: { minHeight: 56, horizontalPadding: 16, leadingIconSize: 20 },
  card: { radius: 16, padding: 16, gap: 12, heroPadding: 20 },
  hypnogram: { minHeight: 144 },
  sleepRing: { strokeWidth: 10, diameterMin: 96, diameterMax: 120 },
  trendBar: { minWidth: 8, minGap: 4 },
  emptyIllustration: { maxWidth: 180 },
  bottomSheet: { topRadius: 24, handleWidth: 36, handleHeight: 4, topPadding: 12, horizontalPadding: 20, snapPoints: [0.5, 0.85], darkScrimOpacity: 0.48, lightScrimOpacity: 0.32 },
  tabBar: { minHeight: 64, iconSize: 24, labelFontSize: 11 },
  segmentedControl: { height: 40, radius: 999, padding: 4 },
  goalBar: { height: 8, radius: 999 },
  snackbar: { minHeight: 48, maxWidth: 560, radius: 12, defaultDuration: 3500, actionDuration: 5000, bottomOffset: 16 },
  dialog: { maxWidth: 420, horizontalMargin: 20, radius: 24, padding: 24, actionMinHeight: 48 },
} as const;

export const charts = {
  hypnogram: { plotHeightMin: 144, axisPoints: 3 },
  sleepRing: { strokeWidth: 10, cap: 'round' },
  trendBars: { minWidth: 8, minGap: 4 },
} as const;

export const accessibility = {
  minTouchTarget: 48,
  heroTouchTarget: 176,
  contrast: { normalTextAA: 4.5, largeTextAA: 3, primaryMetricAAA: 7 },
  dynamicTypeTestScales: [1, 1.3, 2],
} as const;

export const sleepNestTokens = {
  brand,
  neutral,
  semantic,
  sleepStage,
  recovery,
  colors,
  spacing,
  radii,
  typography,
  elevation,
  motion,
  layout,
  components,
  charts,
  accessibility,
} as const;

export type SleepNestTheme = keyof typeof colors;
export type SleepNestTokens = typeof sleepNestTokens;
