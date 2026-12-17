/* eslint-disable @typescript-eslint/no-explicit-any */
import { useActionState } from "react"

import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import { type DefaultValues, useForm, type UseFormProps } from "react-hook-form"
import type z from "zod"
import type { $ZodType } from "zod/v4/core"

import { type PersistKeys } from "@/shared/constants"
import type { ActionResponse, FormAction } from "@/shared/types/global"
import { type TFunction } from "@/shared/types/i18n"

import { useFormPersistence } from "./_internals/use-form-persistence"
import { useHandleFormError } from "./_internals/use-handle-form-error"

type PersistEnabled<TValues> = {
  persistKey: PersistKeys
  persistFields?: (keyof TValues)[]
  persistDebounceMs?: number
  persistTimeToLive?: number
}

type PersistDisabled = {
  persistKey?: undefined
  persistFields?: never
  persistDebounceMs?: never
  persistTimeToLive?: never
}

type Options<
  TSchema extends $ZodType<any, any>,
  TAction extends FormAction<ActionResponse<unknown>>,
> = {
  action: TAction
  getSchemaFn: (t: TFunction<"validation">) => TSchema
  defaultValues: DefaultValues<NoInfer<z.input<TSchema>>>
  disableIfPending?: UseFormProps<z.input<TSchema>>["disabled"]
  initActionStateData?: Awaited<ReturnType<TAction>>["data"]
} & (PersistDisabled | PersistEnabled<NoInfer<z.input<TSchema>>>) &
  Omit<
    UseFormProps<z.input<TSchema>, any, z.output<TSchema>>,
    "resolver" | "disabled" | "defaultValues"
  >

export const useFormWithAction = <
  TSchema extends $ZodType<any, any>,
  TAction extends FormAction<ActionResponse<unknown>>,
  TActionData = Awaited<ReturnType<TAction>>["data"],
>({
  action,
  getSchemaFn,
  initActionStateData,
  disableIfPending,
  persistKey,
  defaultValues,
  persistFields,
  persistDebounceMs,
  persistTimeToLive,
  ...formHookProps
}: Options<TSchema, TAction>) => {
  const [actionState, formAction, isPending] = useActionState(action, {
    status: "init",
    error: null,
    data: initActionStateData || null,
  })

  const t = useTranslations("validation")

  const form = useForm<z.input<TSchema>, any, z.output<TSchema>>({
    resolver: zodResolver(getSchemaFn(t)),
    disabled: disableIfPending ? isPending : undefined,
    defaultValues,
    ...formHookProps,
  })

  const { error } = useHandleFormError(form, actionState.error)

  useFormPersistence({
    form,
    persistKey,
    persistFields,
    persistDebounceMs,
    persistTimeToLive,
    actionStatus: actionState.status,
    isPending,
  })

  return {
    form,
    actionErrorState: actionState.status === "error" ? error : null,
    actionSuccessState:
      actionState.status === "success"
        ? (actionState.data as TActionData)
        : null,
    actionInitState:
      actionState.status === "init" ? (actionState.data as TActionData) : null,
    formAction,
    isPending,
  }
}
