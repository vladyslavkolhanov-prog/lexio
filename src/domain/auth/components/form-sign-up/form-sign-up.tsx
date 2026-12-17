"use client"

import { useTranslations } from "next-intl"

import type { SignUpInsertSchema } from "@/infrastructure/db/types"
import { getSignUpInsertSchema } from "@/infrastructure/db/validation/auth"
import { Form } from "@/shared/components/ui/form"
import { ErrorAlert } from "@/shared/components/widgets/error-alert"
import { FieldInputController } from "@/shared/components/widgets/field-input-controller"
import { FormSubmitButton } from "@/shared/components/widgets/form-submit-button"
import { PersistKeys } from "@/shared/constants"
import { useFormWithAction } from "@/shared/hooks"
import { cn } from "@/shared/utils/cn"

import * as actions from "../../actions"

type Props = {
  className?: string
}

export const FormSignUp = ({ className }: Props) => {
  const { form, actionErrorState, formAction, isPending } = useFormWithAction({
    action: actions.signUp,
    getSchemaFn: getSignUpInsertSchema,
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
    persistKey: PersistKeys.FormSignUp,
    persistFields: ["name", "email"],
    persistTimeToLive: 1000 * 60 * 60,
    mode: "onChange",
    disableIfPending: true,
  })

  const t = useTranslations("formSignUp")

  return (
    <Form {...form}>
      <ErrorAlert
        error={actionErrorState?.error}
        description={actionErrorState?.description}
      />
      <form
        action={formAction}
        className={cn("grid gap-y-7 md:gap-x-6 lg:gap-x-12", className)}
      >
        <FieldInputController<SignUpInsertSchema>
          name="name"
          label={t("name")}
          inputProps={{
            autoComplete: "name",
            placeholder: t("placeholders.name"),
            type: "text",
          }}
        />

        <FieldInputController<SignUpInsertSchema>
          name="email"
          label={t("email")}
          inputProps={{
            autoComplete: "email",
            placeholder: t("placeholders.email"),
            type: "email",
          }}
        />

        <FieldInputController<SignUpInsertSchema>
          name="password"
          label={t("password")}
          inputProps={{
            autoComplete: "new-password",
            placeholder: t("placeholders.password"),
            type: "password",
          }}
        />

        <FieldInputController<SignUpInsertSchema>
          name="confirmPassword"
          label={t("confirmPassword")}
          inputProps={{
            autoComplete: "new-password",
            placeholder: t("placeholders.confirmPassword"),
            type: "password",
          }}
        />

        <FormSubmitButton
          disabled={!form.formState.isValid || isPending}
          className="w-full"
        >
          {t("sendForm")}
        </FormSubmitButton>
      </form>
    </Form>
  )
}
