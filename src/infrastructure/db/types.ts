import type z from "zod"

import type {
  getForgotPasswordInsertSchema,
  getResetPasswordInsertSchema,
  getSignInInsertSchema,
  getSignUpInsertSchema,
} from "./validation/auth"
import type { getWordInsertSchema } from "./validation/words"

export type SignUpInsertSchema = z.infer<
  Awaited<ReturnType<typeof getSignUpInsertSchema>>
>

export type SignInInsertSchema = z.infer<
  Awaited<ReturnType<typeof getSignInInsertSchema>>
>

export type ForgotPasswordInsertSchema = z.infer<
  Awaited<ReturnType<typeof getForgotPasswordInsertSchema>>
>

export type ResetPasswordInsertSchema = z.infer<
  Awaited<ReturnType<typeof getResetPasswordInsertSchema>>
>

export type WordInsertSchema = z.infer<
  Awaited<ReturnType<typeof getWordInsertSchema>>
>

export type AvailableFormFields =
  | keyof SignUpInsertSchema
  | keyof SignInInsertSchema
  | keyof ForgotPasswordInsertSchema
  | keyof ResetPasswordInsertSchema
  | keyof WordInsertSchema
  | "root"
