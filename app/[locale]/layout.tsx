import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import { Space_Grotesk } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Suspense } from "react"
import { NextIntlClientProvider } from "next-intl"
import { getMessages } from "next-intl/server"
import "../globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
})

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const isHindi = locale === "hi"

  return {
    title: {
      default: isHindi ? "आदित्य सर्विसेज - विश्वसनीय सोलर, स्मार्ट बचत" : "Aditya Services - Reliable Solar, Smart Savings",
      template: isHindi ? "%s | आदित्य सर्विसेज" : "%s | Aditya Services",
    },
    description: isHindi
      ? "भारत में प्रोफेशनल सोलर पैनल इंस्टॉलेशन। सरकारी सब्सिडी सहायता, लोन उपलब्ध, ऑन-ग्रिड और ऑफ-ग्रिड सिस्टम 10kW तक।"
      : "Professional solar panel installation in India. Government subsidy assistance, loans available, on-grid & off-grid systems up to 10kW. Expert survey & maintenance.",
    keywords: isHindi
      ? "सोलर पैनल, सोलर इंस्टॉलेशन, सरकारी सब्सिडी, सोलर लोन, नवीकरणीय ऊर्जा, भारत"
      : "solar panels, solar installation, government subsidy, solar loans, renewable energy, India",
    authors: [{ name: "Aditya Services" }],
    generator: "Next.js",
    metadataBase: new URL("https://adityaservices.com"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        hi: "/hi",
      },
    },
    openGraph: {
      title: isHindi ? "आदित्य सर्विसेज - विश्वसनीय सोलर, स्मार्ट बचत" : "Aditya Services - Reliable Solar, Smart Savings",
      description: isHindi
        ? "सरकारी सब्सिडी सहायता और आसान फाइनेंसिंग विकल्पों के साथ प्रोफेशनल सोलर पैनल इंस्टॉलेशन।"
        : "Professional solar panel installation with government subsidy assistance and easy financing options.",
      type: "website",
      locale: isHindi ? "hi_IN" : "en_IN",
      url: `https://adityaservices.com/${locale}`,
      siteName: "Aditya Services",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: isHindi ? "आदित्य सर्विसेज सोलर इंस्टॉलेशन" : "Aditya Services Solar Installation",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isHindi ? "आदित्य सर्विसेज - विश्वसनीय सोलर, स्मार्ट बचत" : "Aditya Services - Reliable Solar, Smart Savings",
      description: isHindi
        ? "सरकारी सब्सिडी सहायता और आसान फाइनेंसिंग विकल्पों के साथ प्रोफेशनल सोलर पैनल इंस्टॉलेशन।"
        : "Professional solar panel installation with government subsidy assistance and easy financing options.",
      images: ["/og-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "your-google-verification-code",
    },
  }
}

export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode
  params: { locale: string }
}>) {
  const messages = await getMessages()

  return (
    <html lang={locale} className={`${dmSans.variable} ${spaceGrotesk.variable} ${GeistMono.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1e40af" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Aditya Solar" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Aditya Services",
              url: "https://adityaservices.com",
              logo: "https://adityaservices.com/logo.png",
              description: "Professional solar panel installation company in India",
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-98765-43210",
                contactType: "customer service",
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          <Suspense fallback={null}>{children}</Suspense>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
