import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sun, Users, Award, CheckCircle, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Sun className="h-8 w-8 text-secondary" />
            <span className="font-display text-xl font-bold text-primary">Aditya Services</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/#services" className="text-sm font-medium hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/subsidy" className="text-sm font-medium hover:text-primary transition-colors">
              Subsidy
            </Link>
            <Link href="/calculator" className="text-sm font-medium hover:text-primary transition-colors">
              Calculator
            </Link>
            <Link href="/about" className="text-sm font-medium text-primary">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          <Button asChild>
            <Link href="/contact">Get Quote</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-6">
            Established 2022 • 1000+ Installations • MNRE Certified
          </Badge>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            About Aditya Services
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Leading solar installation company in India, committed to making clean energy accessible and affordable for
            every home and business.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-primary mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2022 with a vision to accelerate India's transition to renewable energy, Aditya Services
                  has grown from a small team of solar enthusiasts to one of the most trusted names in residential and
                  commercial solar installations.
                </p>
                <p>
                  We recognized the challenges homeowners faced in navigating government subsidies, financing options,
                  and technical complexities of solar installations. Our mission became clear: simplify the solar
                  journey and make clean energy accessible to everyone.
                </p>
                <p>
                  Today, we've successfully installed over 1000 solar systems across multiple states, helping families
                  reduce their electricity bills while contributing to a cleaner environment.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/solar-installation-team-working-on-rooftop.jpg"
                alt="Aditya Services installation team"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">Our Mission & Values</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Sun className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Clean Energy for All</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Making solar energy accessible and affordable for every Indian household, contributing to a
                  sustainable future.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Customer First</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Transparent pricing, honest advice, and exceptional service throughout your solar journey and beyond.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Award className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Quality Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Using only premium components, certified installation practices, and providing comprehensive
                  warranties.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Installation Process */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">Our Installation Process</h2>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-bold">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Site Survey & Assessment</h3>
                  <p className="text-muted-foreground">
                    Our certified engineers visit your location to assess roof condition, shading analysis, electrical
                    infrastructure, and determine optimal system size. This comprehensive survey is completely free.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-bold">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Custom Design & Proposal</h3>
                  <p className="text-muted-foreground">
                    Based on your energy needs and roof layout, we create a customized solar system design with detailed
                    financial projections, subsidy calculations, and ROI analysis.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-bold">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Approvals & Documentation</h3>
                  <p className="text-muted-foreground">
                    We handle all paperwork including electricity board approvals, subsidy applications, net metering
                    permissions, and financing documentation. You don't need to visit any offices.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-bold">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Professional Installation</h3>
                  <p className="text-muted-foreground">
                    Our certified installation team completes the entire setup in 1-2 days using premium components and
                    following all safety protocols. Minimal disruption to your daily routine.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-bold">
                    5
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Net Metering & Commissioning</h3>
                  <p className="text-muted-foreground">
                    We coordinate with your electricity board for net meter installation and system commissioning. Your
                    solar system starts generating savings from day one.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-bold">
                    6
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Handover & Support</h3>
                  <p className="text-muted-foreground">
                    Complete system handover with monitoring app setup, maintenance schedule, and 24/7 customer support.
                    We remain your partner throughout the system's lifetime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">
            Certifications & Partnerships
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Award className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">MNRE Empaneled</h3>
                <p className="text-sm text-muted-foreground">
                  Approved vendor under Ministry of New and Renewable Energy
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <CheckCircle className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">ISO Certified</h3>
                <p className="text-sm text-muted-foreground">ISO 9001:2015 certified for quality management systems</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <Sun className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Authorized Dealer</h3>
                <p className="text-sm text-muted-foreground">
                  Authorized dealer for leading solar panel and inverter brands
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Trained Engineers</h3>
                <p className="text-sm text-muted-foreground">
                  All engineers certified by National Institute of Solar Energy
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12">Our Impact</h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-primary-foreground/80">Installations Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15MW+</div>
              <div className="text-primary-foreground/80">Total Capacity Installed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">₹50Cr+</div>
              <div className="text-primary-foreground/80">Customer Savings Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">12000+</div>
              <div className="text-primary-foreground/80">Tons CO₂ Reduced</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">Get in Touch</h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <MapPin className="h-8 w-8 text-secondary mx-auto mb-2" />
                <CardTitle>Visit Our Office</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  123 Solar Street, Green Energy Complex
                  <br />
                  Mumbai, Maharashtra 400001
                  <br />
                  India
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Phone className="h-8 w-8 text-secondary mx-auto mb-2" />
                <CardTitle>Call Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Sales: +91 98765 43210
                  <br />
                  Support: +91 98765 43211
                  <br />
                  Mon-Sat: 9 AM - 7 PM
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Mail className="h-8 w-8 text-secondary mx-auto mb-2" />
                <CardTitle>Email Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  sales@adityaservices.in
                  <br />
                  support@adityaservices.in
                  <br />
                  info@adityaservices.in
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-4 text-primary">Ready to Go Solar?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of satisfied customers who have made the switch to clean energy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Get Free Site Survey</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/calculator">Calculate Your Savings</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
