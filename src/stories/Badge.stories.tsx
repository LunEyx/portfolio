import type { Meta, StoryObj } from '@storybook/react'
import Badge from '@/components/ui/badge/Badge'

const meta: Meta<typeof Badge> = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['outline', 'solid'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    colorPalette: {
      control: 'select',
      options: ['stone', 'red', 'blue', 'green', 'amber', 'pink', 'purple'],
    },
  },
  args: {
    children: 'Badge',
    variant: 'solid',
    size: 'md',
    colorPalette: 'blue',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Solid: Story = {
  args: {
    variant: 'solid',
  },
}

export const Outline: Story = {
  args: {
    variant: 'outline',
  },
}

export const Red: Story = {
  args: {
    colorPalette: 'red',
  },
}

export const Blue: Story = {
  args: {
    colorPalette: 'blue',
  },
}

export const Size: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <Badge {...args} size="sm">
        sm badge
      </Badge>
      <Badge {...args} size="md">
        md badge
      </Badge>
      <Badge {...args} size="lg">
        lg badge
      </Badge>
    </div>
  ),
}
