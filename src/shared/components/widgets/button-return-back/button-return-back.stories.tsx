import { ButtonSizes, ButtonVariants } from "@/shared/components/ui/button"
import preview from "@/storybook/preview"

import { ButtonReturnBack } from "./button-return-back"

const meta = preview.meta({
  title: "widgets/button-return-back",
  component: ButtonReturnBack,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ButtonVariants,
      description:
        "Defines the visual style of the ButtonReturnBack component.",
      table: {
        defaultValue: {
          summary: "default",
        },
      },
    },
    size: {
      control: "select",
      options: ButtonSizes,
      description: "Controls the size of the ButtonReturnBack component.",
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
