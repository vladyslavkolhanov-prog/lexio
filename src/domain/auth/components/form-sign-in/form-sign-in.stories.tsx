import { withWidth } from "@/storybook/decorators/with-width"
import preview from "@/storybook/preview"

import { FormSignIn } from "./form-sign-in"

const meta = preview.meta({
  title: "domain/auth/form-sign-in",
  component: FormSignIn,
  tags: ["autodocs"],
  argTypes: {
    email: {
      control: "text",
      description: "Email for restore value.",
      table: {
        type: {
          summary: "string | null",
        },
      },
    },
  },
})

export default meta

export const Default = meta.story({
  args: {
    email: "",
  },
  decorators: [withWidth("350px")],
})
