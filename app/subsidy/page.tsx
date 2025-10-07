import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Sun, Award, FileText, Clock, CheckCircle, Calculator } from "lucide-react"
import Link from "next/link"

export default function SubsidyPage() {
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
            <Link href="/subsidy" className="text-sm font-medium text-primary">
              Subsidy
            </Link>
            <Link href="/calculator" className="text-sm font-medium hover:text-primary transition-colors">
              Calculator
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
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
            Government Approved • MNRE Certified • Transparent Process
          </Badge>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            Solar Subsidy Information
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Get up to ₹78,000 government subsidy on your solar installation. We handle the entire subsidy process for
            you.
          </p>
        </div>
      </section>

      {/* Subsidy Overview */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">
            Central Government Subsidy Rates
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-6 w-6 text-secondary" />
                  First 3kW System
                </CardTitle>
                <CardDescription>Higher subsidy rate for initial capacity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">₹18,000</div>
                <div className="text-muted-foreground">per kW installed</div>
                <div className="mt-4 p-3 bg-secondary/10 rounded-lg">
                  <div className="text-sm font-medium">Example: 3kW System</div>
                  <div className="text-lg font-bold text-secondary">Total Subsidy: ₹54,000</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-6 w-6 text-secondary" />
                  Above 3kW Capacity
                </CardTitle>
                <CardDescription>Additional capacity beyond 3kW</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">₹9,000</div>
                <div className="text-muted-foreground">per kW for additional capacity</div>
                <div className="mt-4 p-3 bg-secondary/10 rounded-lg">
                  <div className="text-sm font-medium">Example: 5kW System</div>
                  <div className="text-lg font-bold text-secondary">Total Subsidy: ₹72,000</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Badge variant="outline" className="text-sm">
              Maximum subsidy: ₹78,000 for 10kW system | All figures are estimates
            </Badge>
          </div>
        </div>
      </section>

      {/* Eligibility Checker */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-center mb-8 text-primary">
              Check Your Subsidy Eligibility
            </h2>

            <Card>
              <CardHeader>
                <CardTitle>Subsidy Calculator</CardTitle>
                <CardDescription>
                  Enter your details to get an estimated subsidy amount for your solar installation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="state">Select Your State</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="maharashtra">Maharashtra</SelectItem>
                        <SelectItem value="gujarat">Gujarat</SelectItem>
                        <SelectItem value="rajasthan">Rajasthan</SelectItem>
                        <SelectItem value="karnataka">Karnataka</SelectItem>
                        <SelectItem value="tamilnadu">Tamil Nadu</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="capacity">System Size (kW)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select capacity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 kW</SelectItem>
                        <SelectItem value="2">2 kW</SelectItem>
                        <SelectItem value="3">3 kW</SelectItem>
                        <SelectItem value="4">4 kW</SelectItem>
                        <SelectItem value="5">5 kW</SelectItem>
                        <SelectItem value="7.5">7.5 kW</SelectItem>
                        <SelectItem value="10">10 kW</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="roofType">Roof Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select roof type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="concrete">Concrete/RCC</SelectItem>
                      <SelectItem value="metal">Metal Sheet</SelectItem>
                      <SelectItem value="tile">Tile Roof</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full" size="lg">
                  <Calculator className="h-5 w-5 mr-2" />
                  Calculate My Subsidy
                </Button>

                <div className="p-4 bg-muted rounded-lg">
                  <div className="text-sm text-muted-foreground mb-2">Estimated Results:</div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-lg font-bold text-primary">₹54,000</div>
                      <div className="text-sm text-muted-foreground">Central Subsidy</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-secondary">₹15,000</div>
                      <div className="text-sm text-muted-foreground">State Subsidy</div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t">
                    <div className="text-xl font-bold text-primary">Total: ₹69,000</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">Subsidy Process Timeline</h2>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <FileText className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <CardTitle>Application</CardTitle>
                  <CardDescription>Day 1-3</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">
                    Submit application with required documents. We handle all paperwork for you.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Clock className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <CardTitle>Approval & Installation</CardTitle>
                  <CardDescription>Day 4-30</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">
                    Technical approval, installation by certified team, and system commissioning.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CheckCircle className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <CardTitle>Subsidy Disbursement</CardTitle>
                  <CardDescription>Day 30-90</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">
                    Subsidy amount credited directly to your bank account after final inspection.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">Frequently Asked Questions</h2>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1">
                <AccordionTrigger>What documents are required for subsidy application?</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>Latest electricity bill copy</li>
                    <li>Aadhaar card copy</li>
                    <li>Bank account details with cancelled cheque</li>
                    <li>Property ownership proof (sale deed/registry)</li>
                    <li>Rooftop area measurement certificate</li>
                    <li>Passport size photographs</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>How long does it take to receive the subsidy?</AccordionTrigger>
                <AccordionContent>
                  The subsidy is typically disbursed within 30-90 days after successful installation and commissioning.
                  The exact timeline depends on the state electricity board's processing time and verification
                  procedures.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>Is subsidy available for commercial installations?</AccordionTrigger>
                <AccordionContent>
                  The central government subsidy is primarily for residential installations. However, some states offer
                  separate incentives for commercial and industrial solar installations. Contact us for specific details
                  about your state's policies.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>Can I get subsidy for off-grid solar systems?</AccordionTrigger>
                <AccordionContent>
                  Currently, the central government subsidy is available only for grid-connected (on-grid) solar
                  systems. Off-grid systems are not eligible for the standard residential subsidy scheme.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger>What happens if my subsidy application is rejected?</AccordionTrigger>
                <AccordionContent>
                  If your application is rejected, you'll receive a detailed reason from the authorities. Common reasons
                  include incomplete documentation or technical issues. We help you address these issues and reapply.
                  You can still proceed with the installation without subsidy.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Ready to Apply for Subsidy?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let us handle the entire subsidy process for you. Get started with a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Start Application</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/calculator">Calculate Savings</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
