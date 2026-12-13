import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Button, HStack, Stack, Text } from '@chakra-ui/react'
import { LuArrowRight, LuSend } from 'react-icons/lu'

const palettes = ['brand', 'ink', 'white'] as const
const variants = ['solid', 'subtle', 'surface', 'outline', 'ghost', 'plain'] as const
const sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const

const meta = {
  title: 'UI/Button',
  component: Button,
  args: {
    children: 'Записаться',
    colorPalette: 'brand',
    variant: 'solid',
    size: 'md',
    disabled: false,
    loading: false,
  },
  argTypes: {
    colorPalette: { control: 'select', options: palettes },
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: sizes },
    rounded: { control: 'select', options: ['none', 'l2', 'md', '2xl', '4xl', 'full'] },
    loadingText: { control: 'text' },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const ColorPalettes: Story = {
  render: (args) => (
    <HStack gap="4">
      <Button {...args} colorPalette="brand" variant="solid" />
      <Button {...args} colorPalette="ink" variant="solid" />
      <Button {...args} colorPalette="white" variant="outline" />
    </HStack>
  ),
}

export const PalettesAndVariants: Story = {
  render: (args) => (
    <Stack gap="3">
      <HStack gap="4">
        <Text width="20" />
        {palettes.map((palette) => (
          <Text key={palette} width="32" textStyle="sm" color="fg.muted">
            {palette}
          </Text>
        ))}
      </HStack>
      {variants.map((variant) => (
        <HStack key={variant} gap="4">
          <Text width="20" textStyle="sm" color="fg.muted">
            {variant}
          </Text>
          {palettes.map((palette) => (
            <Stack key={palette} width="32">
              <Button {...args} colorPalette={palette} variant={variant} />
            </Stack>
          ))}
        </HStack>
      ))}
    </Stack>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <HStack gap="3" align="center">
      {sizes.map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </HStack>
  ),
}

export const WithIcons: Story = {
  render: (args) => (
    <HStack gap="3">
      <Button {...args}>
        <LuSend /> Отправить
      </Button>
      <Button {...args}>
        Подробнее <LuArrowRight />
      </Button>
    </HStack>
  ),
}

export const Loading: Story = {
  args: { loading: true, loadingText: 'Отправка...' },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const Rounded: Story = {
  args: { rounded: 'full', textTransform: 'uppercase' },
}
