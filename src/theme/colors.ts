/**
 * Nombres de variables CSS del tema.
 * La única definición de valores literales reside en `./tokens.css`.
 */
export const colorCssVars = {
  primary: '--color-primary',
  primaryHover: '--color-primary-hover',
  primaryActive: '--color-primary-active',
  primarySoft: '--color-primary-soft',
  primarySoftHover: '--color-primary-soft-hover',
  primaryTint: '--color-primary-tint',
  heroSoft: '--color-hero-soft',
  primaryTextOnSoft: '--color-primary-text-on-soft',
  onPrimary: '--color-on-primary',
  onPrimarySoft: '--color-on-primary-soft',
  background: '--color-background',
  surface: '--color-surface',
  surfaceSubtle: '--color-surface-subtle',
  surfaceMuted: '--color-surface-muted',
  sidebar: '--color-sidebar',
  navActive: '--color-nav-active',
  inputSurface: '--color-input-surface',
  textPrimary: '--color-text-primary',
  textSecondary: '--color-text-secondary',
  textBody: '--color-text-body',
  textMuted: '--color-text-muted',
  accentInk: '--color-accent-ink',
  accentInkMuted: '--color-accent-ink-muted',
  border: '--color-border',
  borderStrong: '--color-border-strong',
  borderSubtle: '--color-border-subtle',
  borderControl: '--color-border-control',
  overlay: '--color-overlay',
  focusRing: '--color-focus-ring',
  glassSurface: '--color-glass-surface',
  success: '--color-success',
  successSoft: '--color-success-soft',
  warning: '--color-warning',
  warningSoft: '--color-warning-soft',
  danger: '--color-danger',
  dangerVivid: '--color-danger-vivid',
  dangerSoft: '--color-danger-soft',
  purple: '--color-purple',
  purpleSoft: '--color-purple-soft',
  info: '--color-info',
  infoSoft: '--color-info-soft',
} as const;

export const colors = {
  primary: `var(${colorCssVars.primary})`,
  primaryHover: `var(${colorCssVars.primaryHover})`,
  primaryActive: `var(${colorCssVars.primaryActive})`,
  primarySoft: `var(${colorCssVars.primarySoft})`,
  primarySoftHover: `var(${colorCssVars.primarySoftHover})`,
  primaryTint: `var(${colorCssVars.primaryTint})`,
  heroSoft: `var(${colorCssVars.heroSoft})`,
  primaryTextOnSoft: `var(${colorCssVars.primaryTextOnSoft})`,
  onPrimary: `var(${colorCssVars.onPrimary})`,
  onPrimarySoft: `var(${colorCssVars.onPrimarySoft})`,
  background: `var(${colorCssVars.background})`,
  surface: `var(${colorCssVars.surface})`,
  surfaceSubtle: `var(${colorCssVars.surfaceSubtle})`,
  surfaceMuted: `var(${colorCssVars.surfaceMuted})`,
  sidebar: `var(${colorCssVars.sidebar})`,
  navActive: `var(${colorCssVars.navActive})`,
  inputSurface: `var(${colorCssVars.inputSurface})`,
  textPrimary: `var(${colorCssVars.textPrimary})`,
  textSecondary: `var(${colorCssVars.textSecondary})`,
  textBody: `var(${colorCssVars.textBody})`,
  textMuted: `var(${colorCssVars.textMuted})`,
  accentInk: `var(${colorCssVars.accentInk})`,
  accentInkMuted: `var(${colorCssVars.accentInkMuted})`,
  border: `var(${colorCssVars.border})`,
  borderStrong: `var(${colorCssVars.borderStrong})`,
  borderSubtle: `var(${colorCssVars.borderSubtle})`,
  borderControl: `var(${colorCssVars.borderControl})`,
  overlay: `var(${colorCssVars.overlay})`,
  focusRing: `var(${colorCssVars.focusRing})`,
  glassSurface: `var(${colorCssVars.glassSurface})`,
  success: `var(${colorCssVars.success})`,
  successSoft: `var(${colorCssVars.successSoft})`,
  warning: `var(${colorCssVars.warning})`,
  warningSoft: `var(${colorCssVars.warningSoft})`,
  danger: `var(${colorCssVars.danger})`,
  dangerVivid: `var(${colorCssVars.dangerVivid})`,
  dangerSoft: `var(${colorCssVars.dangerSoft})`,
  purple: `var(${colorCssVars.purple})`,
  purpleSoft: `var(${colorCssVars.purpleSoft})`,
  info: `var(${colorCssVars.info})`,
  infoSoft: `var(${colorCssVars.infoSoft})`,
} as const;

export type Colors = typeof colors;
export type ColorToken = keyof Colors;

function getResolvedThemeColor(token: ColorToken): string {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return colors[token];
  }
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(colorCssVars[token])
    .trim();
  return value || colors[token];
}

export function syncDocumentThemeColor(): void {
  if (typeof document === 'undefined') return;
  const resolvedBg = getResolvedThemeColor('background');
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta && resolvedBg && !resolvedBg.startsWith('var(')) {
    meta.content = resolvedBg;
  }
}
