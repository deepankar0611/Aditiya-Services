"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Home, Calculator, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function ContactSuccessPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-primary">Message Sent Successfully!</CardTitle>
          <CardDescription>
            Thank you for contacting us. We've received your inquiry and will get back to you within 24 hours.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>Our solar experts will review your requirements and contact you soon with:</p>
            <ul className="mt-2 space-y-1 text-left">
              <li>• Personalized solar solution recommendations</li>
              <li>• Detailed cost estimates and savings projections</li>
              <li>• Information about available subsidies and financing</li>
              <li>• Free site survey scheduling</li>
            </ul>
          </div>

          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </Button>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" asChild>
                <Link href="/calculator">
                  <Calculator className="h-4 w-4 mr-2" />
                  Try Calculator
                </Link>
              </Button>

              <Button
                variant="outline"
                onClick={() => {
                  const message = encodeURIComponent(
                    "Hi! I just submitted a contact form. Can you help me with more information about solar installation?",
                  )
                  window.open(`https://wa.me/919876543210?text=${message}`, "_blank")
                }}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
