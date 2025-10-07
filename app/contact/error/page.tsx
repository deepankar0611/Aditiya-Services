"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { XCircle, ArrowLeft, MessageCircle, Phone } from "lucide-react"
import Link from "next/link"

export default function ContactErrorPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <XCircle className="h-8 w-8 text-red-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-primary">Oops! Something went wrong</CardTitle>
          <CardDescription>
            We couldn't process your message right now. Please try again or contact us directly.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>Don't worry! You can still reach us through:</p>
          </div>

          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link href="/contact">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Try Again
              </Link>
            </Button>

            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  window.open("tel:+919876543210", "_self")
                }}
              >
                <Phone className="h-4 w-4 mr-2" />
                Call Us
              </Button>

              <Button
                variant="outline"
                onClick={() => {
                  const message = encodeURIComponent(
                    "Hi! I tried to submit a contact form but encountered an error. Can you help me with solar installation information?",
                  )
                  window.open(`https://wa.me/919876543210?text=${message}`, "_blank")
                }}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>

          <div className="text-center text-xs text-muted-foreground">
            <p>Email: info@adityaservices.in</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
