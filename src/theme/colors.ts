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
  primaryTextOnSoft: '--color-primary-text-on-soft',
  onPrimary: '--color-on-primary',
  background: '--color-background',
  surface: '--color-surface',
  surfaceSubtle: '--color-surface-subtle',
  textPrimary: '--color-text-primary',
  textSecondary: '--color-text-secondary',
  border: '--color-border',
  overlay: '--color-overlay',
  focusRing: '--color-focus-ring',
  glassSurface: '--color-glass-surface',
  success: '--color-success',
  warning: '--color-warning',
  danger: '--color-danger',
  dangerVivid: '--color-danger-vivid',
  info: '--color-info',
} as const;

export const colors = {
  primary: `var(${colorCssVars.primary})`,
  primaryHover: `var(${colorCssVars.primaryHover})`,
  primaryActive: `var(${colorCssVars.primaryActive})`,
  primarySoft: `var(${colorCssVars.primarySoft})`,
  primarySoftHover: `var(${colorCssVars.primarySoftHover})`,
  primaryTextOnSoft: `var(${colorCssVars.primaryTextOnSoft})`,
  onPrimary: `var(${colorCssVars.onPrimary})`,
  background: `var(${colorCssVars.background})`,
  surface: `var(${colorCssVars.surface})`,
  surfaceSubtle: `var(${colorCssVars.surfaceSubtle})`,
  textPrimary: `var(${colorCssVars.textPrimary})`,
  textSecondary: `var(${colorCssVars.textSecondary})`,
  border: `var(${colorCssVars.border})`,
  overlay: `var(${colorCssVars.overlay})`,
  focusRing: `var(${colorCssVars.focusRing})`,
  glassSurface: `var(${colorCssVars.glassSurface})`,
  success: `var(${colorCssVars.success})`,
  warning: `var(${colorCssVars.warning})`,
  danger: `var(${colorCssVars.danger})`,
  dangerVivid: `var(${colorCssVars.dangerVivid})`,
  info: `var(${colorCssVars.info})`,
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
