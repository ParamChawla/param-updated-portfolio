import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/**
 * Signal & Sand: warm ink ground, bone-cream ink, one coral signal.
 * Extends Astryx's neutral theme so every Astryx control (inputs, buttons,
 * tooltips) inherits the portfolio's palette and type.
 */
export const vantageTheme = defineTheme({
  name: 'vantage',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.2},
    body: {
      family: 'Geologica',
      fallbacks: 'ui-sans-serif, system-ui, sans-serif',
    },
    heading: {
      family: 'Geologica',
      fallbacks: 'ui-sans-serif, system-ui, sans-serif',
      weight: 'normal',
    },
    code: {
      family: 'Geologica',
      fallbacks: 'ui-sans-serif, system-ui, sans-serif',
    },
  },
  radius: {base: 8, multiplier: 1},
  motion: {fast: 160, medium: 340, slow: 700, ratio: 0.75},
  tokens: {
    '--color-accent': ['#ff7a52', '#ff7a52'],
    '--color-on-accent': ['#1c0d07', '#1c0d07'],
    '--color-background-body': ['#0f1113', '#0f1113'],
    '--color-background-surface': ['#171a1e', '#171a1e'],
    '--color-background-card': ['#1b1f24', '#1b1f24'],
    '--color-background-popover': ['#1b1f24', '#1b1f24'],
    '--color-background-muted': ['#22262b', '#22262b'],
    '--color-text-primary': ['#f4efe4', '#f4efe4'],
    '--color-text-secondary': ['#c9c2b4', '#c9c2b4'],
    '--color-text-muted': ['#8f897c', '#8f897c'],
    '--color-text-placeholder': ['#7d7769', '#7d7769'],
    '--color-border': ['#2b2f35', '#2b2f35'],
    '--color-border-emphasized': ['#424750', '#424750'],
    '--focus-outline-color': '#ff7a52',
    '--shadow-low': 'none',
    '--shadow-med': 'none',
    '--shadow-high': '0 24px 64px #00000080',
  },
  components: {
    button: {
      base: {
        borderRadius: '999px',
        fontWeight: '500',
        letterSpacing: '0.04em',
      },
    },
  },
});
