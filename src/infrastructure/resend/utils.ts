import { getLocale, getTranslations } from "next-intl/server"
import type { JSX } from "react"
import { Resend } from "resend"

import { ENV_CLIENT } from "@/shared/env.client"
import { ENV_SERVER } from "@/shared/env.server"
import { AppError } from "@/shared/errors/exceptions"

import EmailAlreadyRegistered from "./emails/email-already-registered"
import EmailResetPassword from "./emails/email-reset-password"
import { EmailVerification } from "./emails/email-verification"

type SendEmailProps =
  | {
      email: string
      subject: "emailVerification"
      name: string
      url: string
      expiresIn: number
    }
  | {
      email: string
      subject: "emailAlreadyRegistered" | "emailResetPassword"
      name: string
      url: string
    }

const resend = new Resend(ENV_SERVER.RESEND_API_KEY)

export async function sendEmail(props: SendEmailProps) {
  const { email, name, subject, url } = props
  const locale = await getLocale()
  const t = await getTranslations(`email.${props.subject}`)

  let react: Promise<JSX.Element>
  switch (subject) {
    case "emailVerification":
      react = EmailVerification({
        name,
        url,
        locale,
        expiresIn: props.expiresIn,
      })
      break
    case "emailAlreadyRegistered":
      react = EmailAlreadyRegistered({
        name,
        url,
        locale,
      })
      break
    case "emailResetPassword":
      react = EmailResetPassword({
        name,
        url,
        locale,
      })
      break
    default:
      throw new AppError("EMAIL_TEMPLATE_NOT_FOUND")
  }

  await resend.emails.send({
    from: `${ENV_CLIENT.APP_NAME} ${ENV_SERVER.RESEND_DOMAIN}`,
    to: [email],
    subject: t("subject"),
    react,
  })
}
