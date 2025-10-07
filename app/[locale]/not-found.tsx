"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Search, Phone, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto mb-4 text-6xl font-bold text-muted-foreground">404</div>
          <CardTitle className="text-2xl font-bold text-primary">Page Not Found</CardTitle>
          <CardDescription>The page you're looking for doesn't exist or has been moved.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-muted-foreground">
            <p>Don't worry! Here are some helpful links:</p>
          </div>

          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Go Home
              </Link>
            </Button>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" asChild>
                <Link href="/calculator">
                  <Search className="h-4 w-4 mr-2" />
                  Calculator
                </Link>
              </Button>

              <Button variant="outline" asChild>
                <Link href="/contact">
                  <Phone className="h-4 w-4 mr-2" />
                  Contact
                </Link>
              </Button>
            </div>

            <Button
              variant="outline"
              className="w-full bg-transparent"
              onClick={() => {
                const message = encodeURIComponent(
                  "Hi! I was looking for something on your website but couldn't find it. Can you help?",
                )
                window.open(`https://wa.me/919876543210?text=${message}`, "_blank")
              }}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Get Help on WhatsApp
            </Button>
          </div>

          <div className="text-xs text-muted-foreground">
            <p>Need immediate assistance?</p>
            <p>Call: +91 98765 43210</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
