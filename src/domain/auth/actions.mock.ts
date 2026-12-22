import { fn } from "storybook/test"

import { resolveAfter } from "@/shared/utils/resolve-after"

export const signIn = fn(async (_state: unknown, _formData: FormData) =>
  resolveAfter(
    {
      data: { success: true, message: "Mock sign in" },
      status: "success" as const,
      error: null,
    },
    2000
  )
).mockName("signIn")

export const signInWithProvider = fn(async () =>
  resolveAfter(
    {
      data: { success: true, message: "Mock sign in with provider" },
      status: "success",
      error: null,
    },
    2000
  )
).mockName("signInWithProvider")

export const signUp = fn().mockName("signUp")
export const signOut = fn().mockName("signOut")
export const resendEmail = fn().mockName("resendEmail")
export const forgotPassword = fn().mockName("forgotPassword")
export const resendForgotPassword = fn().mockName("resendForgotPassword")
export const resetPassword = fn().mockName("resetPassword")
