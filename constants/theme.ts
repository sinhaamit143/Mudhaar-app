/**
 * Mudhaar App — Design System Tokens
 *
 * Source: Google Stitch — "Udhaar Khata Management System"
 * Style:  Corporate / Modern · Institutional Stability
 *
 * Primary:  Deep Navy   #0F172A  → authority & trust
 * Success:  Emerald     #10B981  → money received / positive balance
 * Warning:  Amber       #F59E0B  → money given / pending / overdue
 * Neutral:  Slate Gray  #64748B  → structural dividers & labels
 */

import { Platform } from 'react-native';

// ─────────────────────────────────────────────
// 1. PALETTE — Raw color values from Stitch
// ─────────────────────────────────────────────
export const Palette = {
  // Primary — Deep Navy
  navy50:  '#dae2fd',
  navy100: '#bec6e0',
  navy200: '#7c839b',
  navy300: '#3f465c',
  navy400: '#131b2e',
  navy500: '#0f172a',  // ← Brand primary
  navy900: '#000000',

  // Secondary — Emerald Green (Credit / Received)
  emerald50:  '#6ffbbe',
  emerald100: '#4edea3',
  emerald200: '#6cf8bb',
  emerald300: '#00714d',
  emerald400: '#006c49',  // ← Brand secondary
  emerald500: '#005236',
  emerald900: '#002113',

  // Tertiary — Amber (Debit / Pending / Overdue)
  amber50:  '#ffddb8',
  amber100: '#ffb95f',
  amber200: '#f59e0b',
  amber300: '#b87500',
  amber400: '#653e00',
  amber500: '#2a1700',
  amber900: '#000000',

  // Neutrals — Slate
  slate50:  '#f8f9ff',   // Background canvas
  slate100: '#eff4ff',
  slate200: '#e5eeff',
  slate300: '#dce9ff',
  slate400: '#d3e4fe',   // Surface variant / border
  slate500: '#cbdbf5',   // Surface dim
  slate600: '#c6c6cd',   // Outline variant
  slate700: '#76777d',   // Outline
  slate800: '#45464d',   // On-surface variant (labels)
  slate900: '#0b1c30',   // On-surface (body text)

  // Inverse surface (dark mode cards)
  inverse: '#213145',

  // Semantic
  white:     '#ffffff',
  black:     '#000000',

  // Error
  errorLight: '#ffdad6',
  error:      '#ba1a1a',
  errorDark:  '#93000a',
} as const;

// ─────────────────────────────────────────────
// 2. COLORS — Semantic / role-based tokens
//    Light mode only (app uses light mode per Stitch config)
// ─────────────────────────────────────────────
export const Colors = {
  // App background (canvas)
  background:      Palette.slate50,
  onBackground:    Palette.slate900,

  // Surfaces (cards, sheets)
  surface:                Palette.slate50,
  surfaceDim:             Palette.slate500,
  surfaceBright:          Palette.slate50,
  surfaceContainerLowest: Palette.white,
  surfaceContainerLow:    Palette.slate100,
  surfaceContainer:       Palette.slate200,
  surfaceContainerHigh:   Palette.slate300,
  surfaceContainerHighest:Palette.slate400,
  onSurface:              Palette.slate900,
  onSurfaceVariant:       Palette.slate800,

  // Inverse (for dark banners/headers)
  inverseSurface:   Palette.inverse,
  inverseOnSurface: '#eaf1ff',
  inversePrimary:   Palette.navy100,

  // Outline
  outline:        Palette.slate700,
  outlineVariant: Palette.slate600,

  // Primary — Deep Navy
  primary:              Palette.navy500,
  onPrimary:            Palette.white,
  primaryContainer:     Palette.navy400,
  onPrimaryContainer:   Palette.navy200,
  primaryFixed:         Palette.navy50,
  primaryFixedDim:      Palette.navy100,
  onPrimaryFixed:       Palette.navy400,
  onPrimaryFixedVariant:Palette.navy300,

  // Secondary — Emerald Green (Credit / Received)
  secondary:              Palette.emerald400,
  onSecondary:            Palette.white,
  secondaryContainer:     Palette.emerald200,
  onSecondaryContainer:   Palette.emerald300,
  secondaryFixed:         Palette.emerald50,
  secondaryFixedDim:      Palette.emerald100,
  onSecondaryFixed:       Palette.emerald900,
  onSecondaryFixedVariant:Palette.emerald500,

  // Tertiary — Amber (Debit / Pending / Overdue)
  tertiary:              Palette.amber200,
  onTertiary:            Palette.white,
  tertiaryContainer:     Palette.amber500,
  onTertiaryContainer:   Palette.amber300,
  tertiaryFixed:         Palette.amber50,
  tertiaryFixedDim:      Palette.amber100,
  onTertiaryFixed:       Palette.amber500,
  onTertiaryFixedVariant:Palette.amber400,

  // Error
  error:            Palette.error,
  onError:          Palette.white,
  errorContainer:   Palette.errorLight,
  onErrorContainer: Palette.errorDark,

  // ── Semantic aliases (use these in components) ──
  credit:     Palette.emerald400,  // Amount received / positive
  debit:      Palette.amber200,    // Amount given / negative
  success:    Palette.emerald400,  // Success / positive
  pending:    Palette.amber300,    // Pending / overdue
  settled:    Palette.emerald300,  // Settled status
  danger:     Palette.error,       // Delete / destructive

  // Palette Pass-throughs (Neutral/Base)
  white:      Palette.white,
  black:      Palette.black,
  slate50:    Palette.slate50,
  slate100:   Palette.slate100,
  slate200:   Palette.slate200,
  slate300:   Palette.slate300,
  slate400:   Palette.slate400,
  slate500:   Palette.slate500,
  slate600:   Palette.slate600,
  slate700:   Palette.slate700,
  slate800:   Palette.slate800,
  slate900:   Palette.slate900,

  // Tab bar
  tabIconDefault:  Palette.slate700,
  tabIconSelected: Palette.navy500,
} as const;

// ─────────────────────────────────────────────
// 3. TYPOGRAPHY — Stitch font scale
//    Headlines: Hanken Grotesk
//    Body/Labels: Inter
//    Key rule: tabular-nums for all ledger amounts
// ─────────────────────────────────────────────
export const FontFamily = Platform.select({
  ios: {
    // Load these via expo-font in _layout.tsx
    headlineSans: 'HankenGrotesk-Bold',
    headlineSansMedium: 'HankenGrotesk-SemiBold',
    body: 'Inter-Regular',
    bodySemiBold: 'Inter-SemiBold',
    bodyBold: 'Inter-Bold',
    mono: 'ui-monospace',
  },
  android: {
    headlineSans: 'HankenGrotesk-Bold',
    headlineSansMedium: 'HankenGrotesk-SemiBold',
    body: 'Inter-Regular',
    bodySemiBold: 'Inter-SemiBold',
    bodyBold: 'Inter-Bold',
    mono: 'monospace',
  },
  default: {
    headlineSans: 'HankenGrotesk-Bold',
    headlineSansMedium: 'HankenGrotesk-SemiBold',
    body: 'Inter-Regular',
    bodySemiBold: 'Inter-SemiBold',
    bodyBold: 'Inter-Bold',
    mono: 'monospace',
  },
})!;

export const Typography = {
  /** Large page title — e.g. "Total Balance" */
  displayLg: {
    fontFamily: FontFamily.headlineSans,
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.64, // -0.02em at 32px
  },
  /** Section headings — e.g. "Recent Transactions" */
  headlineMd: {
    fontFamily: FontFamily.headlineSansMedium,
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  /** Card titles, tab labels */
  titleSm: {
    fontFamily: FontFamily.bodySemiBold,
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  /** Standard body text */
  bodyMd: {
    fontFamily: FontFamily.body,
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  /** Secondary body text, timestamps */
  bodySm: {
    fontFamily: FontFamily.body,
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  /**
   * Ledger amounts — MUST use tabular numerics
   * so decimal points and digits align vertically in lists.
   */
  numericLedger: {
    fontFamily: FontFamily.bodySemiBold,
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
    fontVariant: ['tabular-nums'] as any,
  },
  /** Small caps labels — e.g. "GIVEN", "RECEIVED" status pills */
  labelCaps: {
    fontFamily: FontFamily.bodyBold,
    fontSize: 12,
    fontWeight: '700' as const,
    lineHeight: 16,
    letterSpacing: 0.6, // 0.05em at 12px
    textTransform: 'uppercase' as const,
  },
} as const;

// ─────────────────────────────────────────────
// 4. SPACING — 8px base grid (1rem = 16px)
// ─────────────────────────────────────────────
export const Spacing = {
  xs:   4,   // 0.25rem
  sm:   8,   // 0.5rem  — internal card gaps
  md:   16,  // 1rem    — container padding, between items
  lg:   24,  // 1.5rem  — between sections
  xl:   32,  // 2rem    — section margins
  xxl:  48,

  /** Standard horizontal padding for all screen containers */
  containerPadding: 16,
  /** Gap between transaction cards in a list */
  cardGap: 16,
  /** Gap between tightly grouped items inside a card */
  innerGap: 8,
  /** Section margin (between major sections) */
  sectionMargin: 32,
} as const;

// ─────────────────────────────────────────────
// 5. SHAPE — Corner radius tokens
// ─────────────────────────────────────────────
export const Radius = {
  sm:   4,    // 0.25rem — small elements
  md:   8,    // 0.5rem  — standard cards, buttons ← DEFAULT
  lg:   12,   // 0.75rem
  xl:   16,   // 1rem    — bottom sheets, large action containers
  xxl:  24,   // 1.5rem
  full: 9999, // pill — status chips, FAB
} as const;

// ─────────────────────────────────────────────
// 6. ELEVATION — Tonal shadow layers
//    (Use these with react-native shadow props)
// ─────────────────────────────────────────────
export const Elevation = {
  /** Level 0 — Background. No shadow. */
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  /** Level 1 — Cards. Subtle lift. */
  card: {
    shadowColor: Palette.navy500,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  /** Level 2 — Sticky headers, modals. Stronger lift. */
  modal: {
    shadowColor: Palette.navy500,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  /** Level 3 — FAB / floating action button. */
  fab: {
    shadowColor: Palette.navy500,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 10,
  },
} as const;

// ─────────────────────────────────────────────
// 7. COMPONENT TOKENS — Pre-built token combos
//    for common UI elements
// ─────────────────────────────────────────────
export const ComponentTokens = {
  /** Standard white transaction card */
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    padding: Spacing.md,
    ...Elevation.card,
  },
  /** Primary CTA button — Deep Navy solid */
  buttonPrimary: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    minHeight: 48,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
  },
  /** Ghost / secondary button — Navy border, transparent bg */
  buttonGhost: {
    backgroundColor: 'transparent',
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.primary,
    minHeight: 48,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
  },
  /** Status chip — e.g. "Settled", "Pending", "Overdue" */
  statusChip: {
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs,
  },
  /** Input field */
  input: {
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    backgroundColor: Colors.surfaceContainerLowest,
    fontSize: Typography.bodyMd.fontSize,
    color: Colors.onSurface,
  },
  /** Floating Action Button */
  fab: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    width: 56,
    height: 56,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    ...Elevation.fab,
  },
} as const;

// ─────────────────────────────────────────────
// 8. LEGACY EXPORT — Keeps existing imports working
//    (components using `Colors.light.text` etc.)
// ─────────────────────────────────────────────
/** @deprecated Use named exports above. This exists for backward compat. */
export const LegacyColors = {
  light: {
    text:           Colors.onSurface,
    background:     Colors.background,
    tint:           Colors.primary,
    icon:           Colors.onSurfaceVariant,
    tabIconDefault: Colors.tabIconDefault,
    tabIconSelected:Colors.tabIconSelected,
  },
  dark: {
    text:           Colors.inverseOnSurface,
    background:     Colors.inverseSurface,
    tint:           Colors.inversePrimary,
    icon:           Palette.navy100,
    tabIconDefault: Palette.navy100,
    tabIconSelected:Colors.inversePrimary,
  },
} as const;

/** @deprecated Use FontFamily instead. */
export const Fonts = FontFamily;
