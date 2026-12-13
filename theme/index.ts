// src/theme/index.ts
import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

const basePalette = 'teal'
const paletteSteps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: Object.fromEntries(
          paletteSteps.map((step) => [step, { value: `{colors.${basePalette}.${step}}` }]),
        ),
      },
      fonts: {
        heading: { value: "'Inter Display', sans-serif" },
        body: { value: "'Inter', sans-serif" },
      },
      radii: { l2: { value: '10px' } },
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: `{colors.${basePalette}.400}` },
          contrast: { value: '{colors.gray.950}' },
          fg: { value: `{colors.${basePalette}.fg}` },
          muted: { value: `{colors.${basePalette}.muted}` },
          subtle: { value: `{colors.${basePalette}.subtle}` },
          emphasized: { value: `{colors.${basePalette}.emphasized}` },
          focusRing: { value: `{colors.${basePalette}.400}` },
        },
        ink: {
          solid: { value: { _light: '{colors.gray.950}', _dark: 'white' } },
          contrast: { value: { _light: 'white', _dark: '{colors.gray.950}' } },
          fg: { value: { _light: '{colors.gray.950}', _dark: '{colors.gray.50}' } },
          muted: { value: '{colors.gray.muted}' },
          subtle: { value: '{colors.gray.subtle}' },
          emphasized: { value: '{colors.gray.emphasized}' },
          focusRing: { value: { _light: '{colors.gray.950}', _dark: 'white' } },
        },
        white: {
          solid: { value: 'white' },
          contrast: { value: '{colors.gray.950}' },
          fg: { value: { _light: '{colors.gray.950}', _dark: 'white' } },
          muted: { value: { _light: '{colors.gray.300}', _dark: '{colors.gray.700}' } },
          subtle: { value: { _light: '{colors.gray.50}', _dark: '{colors.gray.900}' } },
          emphasized: { value: { _light: '{colors.gray.100}', _dark: '{colors.gray.800}' } },
          focusRing: { value: { _light: '{colors.gray.950}', _dark: 'white' } },
        },
        'bg.canvas': { value: { _light: 'white', _dark: '{colors.gray.950}' } },
      },
    },
  },
  globalCss: { html: { colorPalette: 'brand' } },
})

export const system = createSystem(defaultConfig, config)
