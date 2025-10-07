import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import { Space_Grotesk } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Aditya Services - Reliable Solar, Smart Savings",
  description:
    "Professional solar panel installation in India. Government subsidy assistance, loans available, on-grid & off-grid systems up to 10kW. Expert survey & maintenance.",
  keywords: "solar panels, solar installation, government subsidy, solar loans, renewable energy, India",
  authors: [{ name: "Aditya Services" }],
  generator: "Next.js",
  metadataBase: new URL("https://adityaservices.com"),
  openGraph: {
    title: "Aditya Services - Reliable Solar, Smart Savings",
    description: "Professional solar panel installation with government subsidy assistance and easy financing options.",
    type: "website",
    locale: "en_IN",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html className={`${dmSans.variable} ${spaceGrotesk.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
