"use client"

import { Component, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, RefreshCw, Home, MessageCircle } from "lucide-react"
import Link from "next/link"

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error("Error Boundary caught an error:", error, errorInfo)

    // Log to external service in production
    if (process.env.NODE_ENV === "production") {
      // TODO: Send to Sentry or other error tracking service
      // Sentry.captureException(error, { extra: errorInfo })
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                <AlertTriangle className="h-8 w-8 text-orange-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-primary">Something went wrong</CardTitle>
              <CardDescription>
                We encountered an unexpected error. Our team has been notified and is working on a fix.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {process.env.NODE_ENV === "development" && this.state.error && (
                <div className="bg-muted p-3 rounded text-xs font-mono text-muted-foreground">
                  {this.state.error.message}
                </div>
              )}

              <div className="space-y-2">
                <Button
                  className="w-full"
                  onClick={() => {
                    this.setState({ hasError: false })
                    window.location.reload()
                  }}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Try Again
                </Button>

                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" asChild>
                    <Link href="/">
                      <Home className="h-4 w-4 mr-2" />
                      Home
                    </Link>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => {
                      const message = encodeURIComponent("Hi! I encountered an error on your website. Can you help?")
                      window.open(`https://wa.me/919876543210?text=${message}`, "_blank")
                    }}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Support
                  </Button>
                </div>
              </div>

              <div className="text-center text-xs text-muted-foreground">
                <p>Error ID: {Date.now().toString(36)}</p>
                <p>If the problem persists, please contact support</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    }

    return this.props.children
  }
}
