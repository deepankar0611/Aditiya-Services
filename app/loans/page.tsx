import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sun, CreditCard, TrendingDown, Shield, Calculator, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function LoansPage() {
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
            <Link href="/loans" className="text-sm font-medium text-primary">
              Loans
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
            Easy Financing • Quick Approval • Competitive Rates
          </Badge>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            Solar Loan Options
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Make solar affordable with flexible financing options. Get your solar system installed today and pay in easy
            EMIs.
          </p>
        </div>
      </section>

      {/* Loan Benefits */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">
            Why Choose Solar Financing?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <TrendingDown className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Lower EMI than Electricity Bill</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Your monthly EMI will be less than your current electricity bill, giving you immediate savings.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>No Collateral Required</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get financing without pledging any additional security. The solar system itself serves as collateral.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <CheckCircle className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Quick Approval</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get loan approval within 24-48 hours with minimal documentation and hassle-free processing.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Loan Options */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">Flexible Financing Plans</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-6 w-6 text-secondary" />
                  Standard Solar Loan
                </CardTitle>
                <CardDescription>Perfect for residential installations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Interest Rate</div>
                    <div className="text-lg font-bold text-primary">9.5% - 12%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Loan Tenure</div>
                    <div className="text-lg font-bold text-primary">Up to 10 years</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Loan Amount</div>
                    <div className="text-lg font-bold text-primary">₹50K - ₹10L</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Processing Fee</div>
                    <div className="text-lg font-bold text-primary">1% + GST</div>
                  </div>
                </div>
                <ul className="text-sm space-y-1">
                  <li>• Minimal documentation required</li>
                  <li>• No prepayment penalty after 1 year</li>
                  <li>• Flexible EMI options</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-6 w-6 text-secondary" />
                  Premium Solar Loan
                </CardTitle>
                <CardDescription>For larger installations and commercial use</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Interest Rate</div>
                    <div className="text-lg font-bold text-primary">8.5% - 11%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Loan Tenure</div>
                    <div className="text-lg font-bold text-primary">Up to 15 years</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Loan Amount</div>
                    <div className="text-lg font-bold text-primary">₹5L - ₹50L</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Processing Fee</div>
                    <div className="text-lg font-bold text-primary">0.5% + GST</div>
                  </div>
                </div>
                <ul className="text-sm space-y-1">
                  <li>• Lower interest rates for higher amounts</li>
                  <li>• Extended repayment tenure</li>
                  <li>• Priority processing</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Loan Pre-Check Form */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-center mb-8 text-primary">
              Check Your Loan Eligibility
            </h2>

            <Card>
              <CardHeader>
                <CardTitle>Loan Pre-Assessment</CardTitle>
                <CardDescription>Get an instant estimate of your loan eligibility and EMI amount</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Enter your full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="monthlyBill">Monthly Electricity Bill</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select bill range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1000-2000">₹1,000 - ₹2,000</SelectItem>
                        <SelectItem value="2000-5000">₹2,000 - ₹5,000</SelectItem>
                        <SelectItem value="5000-10000">₹5,000 - ₹10,000</SelectItem>
                        <SelectItem value="10000+">₹10,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employment">Employment Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select employment" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="salaried">Salaried</SelectItem>
                        <SelectItem value="self-employed">Self Employed</SelectItem>
                        <SelectItem value="business">Business Owner</SelectItem>
                        <SelectItem value="retired">Retired</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="income">Monthly Income</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select income range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="25000-50000">₹25,000 - ₹50,000</SelectItem>
                        <SelectItem value="50000-100000">₹50,000 - ₹1,00,000</SelectItem>
                        <SelectItem value="100000-200000">₹1,00,000 - ₹2,00,000</SelectItem>
                        <SelectItem value="200000+">₹2,00,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="systemSize">Desired System Size</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select capacity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 kW</SelectItem>
                        <SelectItem value="5">5 kW</SelectItem>
                        <SelectItem value="7.5">7.5 kW</SelectItem>
                        <SelectItem value="10">10 kW</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button className="w-full" size="lg">
                  <Calculator className="h-5 w-5 mr-2" />
                  Check Eligibility & Calculate EMI
                </Button>

                <div className="p-4 bg-muted rounded-lg">
                  <div className="text-sm text-muted-foreground mb-2">Estimated Results:</div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-lg font-bold text-primary">₹2,85,000</div>
                      <div className="text-sm text-muted-foreground">Eligible Loan Amount</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-secondary">₹3,200</div>
                      <div className="text-sm text-muted-foreground">Monthly EMI (10 years)</div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t">
                    <div className="text-sm text-muted-foreground">Interest Rate: 10.5% per annum</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partner Banks */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">Our Financing Partners</h2>

          <div className="grid md:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="h-16 bg-muted rounded-lg flex items-center justify-center mb-4">
                  <span className="font-bold text-muted-foreground">Bank Logo</span>
                </div>
                <h3 className="font-semibold">Leading Public Bank</h3>
                <p className="text-sm text-muted-foreground">Competitive rates starting 9.5%</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="h-16 bg-muted rounded-lg flex items-center justify-center mb-4">
                  <span className="font-bold text-muted-foreground">NBFC Logo</span>
                </div>
                <h3 className="font-semibold">Trusted NBFC</h3>
                <p className="text-sm text-muted-foreground">Quick approval in 24 hours</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="h-16 bg-muted rounded-lg flex items-center justify-center mb-4">
                  <span className="font-bold text-muted-foreground">Fintech Logo</span>
                </div>
                <h3 className="font-semibold">Digital Lender</h3>
                <p className="text-sm text-muted-foreground">100% digital process</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="h-16 bg-muted rounded-lg flex items-center justify-center mb-4">
                  <span className="font-bold text-muted-foreground">Bank Logo</span>
                </div>
                <h3 className="font-semibold">Private Bank</h3>
                <p className="text-sm text-muted-foreground">Flexible tenure options</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Ready to Finance Your Solar Journey?</h2>
          <p className="text-xl mb-8 opacity-90">Get pre-approved for a solar loan and start saving from day one.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Apply for Loan</Link>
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
