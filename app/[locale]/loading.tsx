import { Skeleton } from "@/components/ui/skeleton"
import { Sun } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Skeleton */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sun className="h-8 w-8 text-secondary animate-pulse" />
            <Skeleton className="h-6 w-32" />
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-16" />
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-9 w-20" />
          </div>
        </div>
      </header>

      {/* Hero Section Skeleton */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Skeleton className="h-6 w-96 mx-auto mb-6" />
          <Skeleton className="h-16 w-full max-w-4xl mx-auto mb-6" />
          <Skeleton className="h-6 w-full max-w-2xl mx-auto mb-8" />

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Skeleton className="h-12 w-48" />
            <Skeleton className="h-12 w-48" />
          </div>

          <Skeleton className="h-64 w-full max-w-4xl mx-auto rounded-lg" />
        </div>
      </section>

      {/* Content Skeleton */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <Skeleton className="h-10 w-64 mx-auto mb-12" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-background rounded-lg p-6 space-y-4">
                <Skeleton className="h-12 w-12 mx-auto" />
                <Skeleton className="h-6 w-32 mx-auto" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
