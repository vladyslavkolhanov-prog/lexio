import preview from "@/storybook/preview"

import { Button, ButtonSizes, ButtonVariants } from "./button"

const meta = preview.meta({
  title: "ui/button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ButtonVariants,
      description: "Defines the visual style of the button component.",
      table: {
        defaultValue: {
          summary: "default",
        },
      },
    },
    size: {
      control: "select",
      options: ButtonSizes,
      description: "Controls the size of the button component.",
      table: {
        defaultValue: {
          summary: "default",
        },
      },
    },
    render: {
      table: { disable: true },
    },
    focusableWhenDisabled: {
      table: { disable: true },
    },
    nativeButton: {
      table: { disable: true },
    },
  },
  args: {
    variant: "default",
    size: "default",
    children: "Button",
  },
})

export default meta

export const Default = meta.story({
  args: {},
})
