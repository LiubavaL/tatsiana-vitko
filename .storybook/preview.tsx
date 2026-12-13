import type { Preview } from '@storybook/nextjs-vite'
import { ChakraProvider } from '@chakra-ui/react'
import { ThemeProvider } from 'next-themes'
import { system } from '../theme'
import '../src/app/(frontend)/styles.css'
import './preview.css'

const preview: Preview = {
  globalTypes: {
    colorMode: {
      description: 'Color mode',
      toolbar: {
        title: 'Color mode',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { colorMode: 'light' },
  decorators: [
    (Story, context) => (
      <ChakraProvider value={system}>
        <ThemeProvider attribute="class" forcedTheme={context.globals.colorMode} disableTransitionOnChange>
          <Story />
        </ThemeProvider>
      </ChakraProvider>
    ),
  ],
  parameters: {
    layout: 'centered',
    controls: { matchers: { color: /(background|color)$/i } },
  },
}

export default preview
