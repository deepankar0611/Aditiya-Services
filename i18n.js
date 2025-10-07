import { getRequestConfig } from "next-intl/server"

// Can be imported from a shared config
const locales = ["en", "hi"]

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  // If invalid locale, fallback to default locale instead of calling notFound()
  const validLocale = locales.includes(locale) ? locale : "en"

  return {
    locale: validLocale,
    messages: (await import(`./messages/${validLocale}.json`)).default,
  }
})
