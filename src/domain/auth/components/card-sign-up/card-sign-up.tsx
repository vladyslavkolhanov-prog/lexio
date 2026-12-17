import { getTranslations } from "next-intl/server"

import { ButtonOauth } from "@/domain/auth/components/button-oauth/button-oauth"
import { Link } from "@/shared/components/ui/link"
import { SeparatorWithLabel } from "@/shared/components/ui/separator"
import { Routes } from "@/shared/constants"
import { cn } from "@/shared/utils/cn"

import { FormSignUp } from "../form-sign-up"

type Props = {
  className?: string
}

export const CardSignUp = async ({ className }: Props) => {
  const t = await getTranslations("cardSignUp")

  return (
    <section className={cn("space-y-6", className)}>
      <hgroup>
        <h1 className="u-h1">{t("title")}</h1>
        <p className="mt-1 u-p-sm">{t("subtitle")}</p>
      </hgroup>

      <ButtonOauth
        provider="google"
        className="w-full"
      />

      <SeparatorWithLabel>{t("separator")}</SeparatorWithLabel>

      <FormSignUp />

      <p className="text-center u-p-sm">
        {t("haveAccount")}{" "}
        <Link
          href={Routes.SignIn}
          variant="wrapper"
          className="u-a hover:underline"
        >
          {t("signinLink")}
        </Link>
      </p>
    </section>
  )
}
