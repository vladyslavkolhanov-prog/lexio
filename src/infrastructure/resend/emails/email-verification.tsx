import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components"
import { createTranslator, type Locale } from "next-intl"

type Props = {
  name: string
  url: string
  expiresIn: number
  locale: Locale
}

export const EmailVerification = async ({
  name,
  url,
  expiresIn,
  locale,
}: Props) => {
  const t = createTranslator({
    messages: await import(`../../i18n/messages/shared/common/${locale}.json`),
    namespace: "email.emailVerification.letter",
    locale,
  })

  return (
    <Html lang={locale}>
      <Head />
      <Preview>{t("preview")}</Preview>
      <Tailwind>
        <Body className="bg-[#f6f9fc] font-sans">
          <Container className="mx-auto mt-0 mb-16 max-w-140 rounded-lg border border-solid border-[#e6ebf1] bg-white px-5 py-10">
            <Heading className="pt-4.25 text-2xl font-normal tracking-[-0.5px] text-[#484848]">
              {t("heading", { name })}
            </Heading>

            <Text className="mb-3.75 text-base text-[#3c4149]">
              {t("paragraphMain")}
            </Text>

            <Section className="my-8 text-center">
              <Button
                className="block rounded-[5px] bg-black px-6 py-3 text-center text-base font-semibold text-white no-underline"
                href={url}
              >
                {t("button")}
              </Button>
            </Section>

            <Text className="mb-3.75 text-sm text-[#3c4149]">
              {t("paragraphDescription", { expiresIn })}
            </Text>

            <Hr className="my-5 border-[#e6ebf1]" />

            <Text className="text-xs text-[#8898aa]">
              {t("footer")}
              <br />
              <Link
                href={url}
                className="text-xs text-[#b4becc]"
              >
                {url}
              </Link>
            </Text>

            <Text className="text-xs text-[#8898aa]">
              © {new Date().getFullYear()} LEXIO. {t("footer-copyright")}
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

EmailVerification.PreviewProps = {
  name: "John Doe",
  url: "http://sdadwqe123wddsjhakh4h324hdnas",
  expiresIn: 3,
  locale: "en",
} satisfies Props

export default EmailVerification
