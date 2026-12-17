import { hasLocale } from "next-intl"
import { getRequestConfig } from "next-intl/server"

import { routing } from "./routing"

const messageLoaders = {
  en: async () => ({
    ...(await import("./messages/domain/auth/en.json")).default,
    ...(await import("./messages/shared/common/en.json")).default,
    ...(await import("./messages/shared/components/en.json")).default,
  }),

  uk: async () => ({
    ...(await import("./messages/domain/auth/uk.json")).default,
    ...(await import("./messages/shared/common/uk.json")).default,
    ...(await import("./messages/shared/components/uk.json")).default,
  }),
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale

  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale

  return {
    locale,
    messages: await messageLoaders[locale](),
  }
})
