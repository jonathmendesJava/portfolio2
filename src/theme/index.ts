import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

const portfolioTheme = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: "'Syne', system-ui, sans-serif" },
        body: { value: "'Outfit', system-ui, sans-serif" },
        mono: { value: "'JetBrains Mono', ui-monospace, monospace" },
      },
      colors: {
        surface: {
          DEFAULT: { value: '#0a0a0f' },
          raised: { value: '#12121a' },
          card: { value: '#161622' },
        },
        accent: {
          cyan: { value: '#00f5d4' },
          violet: { value: '#7b2ff7' },
          pink: { value: '#ff2e88' },
        },
      },
    },
    semanticTokens: {
      colors: {
        fg: {
          DEFAULT: { value: '{colors.white}' },
          muted: { value: 'rgba(255,255,255,0.62)' },
          subtle: { value: 'rgba(255,255,255,0.38)' },
        },
        border: {
          glow: { value: 'rgba(0, 245, 212, 0.35)' },
          subtle: { value: 'rgba(255,255,255,0.08)' },
        },
      },
    },
  },
  globalCss: {
    'html, body, #root': {
      minHeight: '100%',
      bg: 'surface',
      color: 'fg',
      fontFamily: 'body',
      scrollBehavior: 'auto',
    },
    '::selection': {
      bg: 'accent.cyan/30',
      color: 'white',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
    },
  },
})

export const portfolioSystem = createSystem(defaultConfig, portfolioTheme)
