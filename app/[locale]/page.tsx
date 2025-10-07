"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sun, Zap, Shield, Phone, MessageCircle, Calculator, Award } from "lucide-react"
import { useTranslations } from "next-intl"
import Link from "next/link"
import Image from "next/image"
import { LanguageSwitcher } from "@/components/language-switcher"

export default function HomePage() {
  const t = useTranslations()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Sun className="h-8 w-8 text-secondary" />
            <span className="font-display text-xl font-bold text-primary">{t("common.company")}</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">
              {t("navigation.services")}
            </a>
            <Link href="/subsidy" className="text-sm font-medium hover:text-primary transition-colors">
              {t("navigation.subsidy")}
            </Link>
            <Link href="/calculator" className="text-sm font-medium hover:text-primary transition-colors">
              {t("navigation.calculator")}
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
              {t("navigation.about")}
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
              {t("navigation.contact")}
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            <LanguageSwitcher />
            <Button variant="outline" size="sm">
              <MessageCircle className="h-4 w-4 mr-2" />
              {t("common.whatsapp")}
            </Button>
            <Button size="sm">{t("common.getQuote")}</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-6">
            MNRE-aligned processes • Expert installation • Transparent pricing
          </Badge>

          <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-6 text-balance">
            {t("hero.title")}
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">{t("hero.subtitle")}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8">
              <Calculator className="h-5 w-5 mr-2" />
              {t("hero.cta1")}
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              <Award className="h-5 w-5 mr-2" />
              {t("hero.cta2")}
            </Button>
          </div>

          {/* Hero Image */}
          <div className="relative mx-auto max-w-4xl">
            <Image
              src="/modern-solar-panels-on-indian-rooftop-with-blue-sk.jpg"
              alt="Solar panels installation on rooftop"
              width={1200}
              height={600}
              priority
              className="rounded-lg shadow-2xl"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            />
          </div>
        </div>
      </section>

      {/* Why Solar Now Section */}
      <section id="services" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">{t("services.title")}</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <Zap className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Lower Bills</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Reduce electricity bills by up to 90% with solar power generation</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Award className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Government Subsidy</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Get up to 40% subsidy on solar installation from government schemes</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Sun className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Net Metering</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Sell excess power back to grid and earn credits on your electricity bill
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Environment</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Reduce carbon footprint and contribute to a cleaner, greener future</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">
            Solar Solutions for Every Need
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sun className="h-6 w-6 text-secondary" />
                  {t("services.onGrid.title")}
                </CardTitle>
                <CardDescription>{t("services.onGrid.description")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• 1kW to 10kW capacity</li>
                  <li>• Sell excess power to grid</li>
                  <li>• Lower installation cost</li>
                  <li>• Government subsidy eligible</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-6 w-6 text-secondary" />
                  {t("services.offGrid.title")}
                </CardTitle>
                <CardDescription>{t("services.offGrid.description")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• 1kW to 10kW capacity</li>
                  <li>• Battery backup included</li>
                  <li>• Complete energy independence</li>
                  <li>• Perfect for remote areas</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/solutions">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Ready to Go Solar?</h2>
          <p className="text-xl mb-8 opacity-90">Get a free site survey and personalized quote today</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              <Phone className="h-5 w-5 mr-2" />
              {t("common.callNow")}
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              {t("common.whatsapp")}
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-muted">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sun className="h-6 w-6 text-secondary" />
                <span className="font-display text-lg font-bold">{t("common.company")}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t("common.tagline")}. Professional installation with government subsidy assistance.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">{t("navigation.services")}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Solar Installation</li>
                <li>Subsidy Assistance</li>
                <li>Maintenance</li>
                <li>Net Metering</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Free Site Survey</li>
                <li>Loan Assistance</li>
                <li>Warranty Support</li>
                <li>Technical Help</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">{t("navigation.contact")}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>sales@adityaservices.in</li>
                <li>+91 XXXXX XXXXX</li>
                <li>WhatsApp Support</li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; 2024 {t("common.company")}. All rights reserved. | All prices and subsidy figures are estimates.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
