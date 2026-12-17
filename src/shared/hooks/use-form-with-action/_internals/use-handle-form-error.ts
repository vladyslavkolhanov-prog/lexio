import { useEffect } from "react"

import type {
  FieldValues,
  GlobalError,
  Path,
  UseFormReturn,
} from "react-hook-form"

import type { ServerError } from "@/shared/types/global"

export const useHandleFormError = <
  TFieldValues extends FieldValues,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  TContext = any,
  TTransformedValues extends FieldValues | undefined = undefined,
>(
  form: UseFormReturn<TFieldValues, TContext, TTransformedValues>,
  serverError: ServerError | null
) => {
  const { setError } = form

  const isRootPathError = !!serverError?.details?.paths?.includes("root")

  const shouldShowError = !!(
    serverError?.details &&
    (isRootPathError || serverError.details.fieldErrors)
  )

  const error: GlobalError | undefined = shouldShowError
    ? { type: "server", message: serverError.message }
    : undefined

  const description = isRootPathError
    ? undefined
    : serverError?.details?.fieldErrors

  useEffect(() => {
    if (!serverError?.details) return

    const { paths, fieldErrors } = serverError.details
    const { message } = serverError

    if (paths) {
      if (paths.includes("root")) {
        setError("root", { type: "server", message })
        return
      }

      paths.forEach((path, i) => {
        setError(
          path as Path<TFieldValues>,
          { type: "server", message },
          {
            shouldFocus: !i,
          }
        )
      })
    }

    if (fieldErrors) {
      setError("root", { type: "server", message })
    }
  }, [serverError, setError])

  return { error: { error, description } }
}
