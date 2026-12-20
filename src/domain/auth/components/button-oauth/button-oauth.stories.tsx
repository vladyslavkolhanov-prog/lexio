import type { SocialProviders } from "@/domain/auth/constants"
import { ButtonSizes, ButtonVariants } from "@/shared/components/ui/button"
import preview from "@/storybook/preview"

import { ButtonOauth } from "./button-oauth"

const providers = ["google"] satisfies SocialProviders[]

const meta = preview.meta({
  title: "domain/auth/button-oauth",
  component: ButtonOauth,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ButtonVariants,
      description: "Defines the visual style of the ButtonOauth component.",
      table: {
        defaultValue: {
          summary: "outline",
        },
      },
    },
    provider: {
      control: "select",
      options: providers,
      description: "Social network provider variant.",
    },
    size: {
      control: "select",
      options: ButtonSizes,
      description: "Controls the size of the ButtonOauth component.",
      table: {
        defaultValue: {
          summary: "xxl",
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
    variant: "outline",
    size: "xxl",
  },
})

export default meta

export const Default = meta.story({
  args: {
    provider: "google",
  },
})
