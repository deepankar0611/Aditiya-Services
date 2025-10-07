import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sun, Zap, Battery, Shield, Award, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function SolutionsPage() {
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
            <Link href="/#services" className="text-sm font-medium text-primary">
              Services
            </Link>
            <Link href="/subsidy" className="text-sm font-medium hover:text-primary transition-colors">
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
            On-Grid • Off-Grid • Hybrid Systems • Up to 10kW
          </Badge>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            Solar Solutions for Every Need
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Choose from our range of solar systems designed for Indian homes and businesses. From 1kW to 10kW capacity
            with premium components and warranties.
          </p>
        </div>
      </section>

      {/* System Types */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <Tabs defaultValue="on-grid" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-12">
              <TabsTrigger value="on-grid">On-Grid Systems</TabsTrigger>
              <TabsTrigger value="off-grid">Off-Grid Systems</TabsTrigger>
              <TabsTrigger value="hybrid">Hybrid Systems</TabsTrigger>
            </TabsList>

            <TabsContent value="on-grid" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="font-display text-3xl font-bold text-primary mb-4">On-Grid Solar Systems</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Connected to the electricity grid with net metering. Sell excess power back to the grid and reduce
                  your electricity bills.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Sun className="h-8 w-8 text-secondary" />
                      <Badge variant="secondary">Popular</Badge>
                    </div>
                    <CardTitle>1kW System</CardTitle>
                    <CardDescription>Perfect for small homes</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-2xl font-bold text-primary">₹45,000 - ₹55,000</div>
                    <div className="text-sm text-muted-foreground">After subsidy: ₹27,000 - ₹37,000</div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Monthly Generation:</span>
                        <span className="font-medium">120-150 units</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Space Required:</span>
                        <span className="font-medium">100 sqft</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Panel Warranty:</span>
                        <span className="font-medium">25 years</span>
                      </div>
                    </div>

                    <Button className="w-full bg-transparent" variant="outline">
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Sun className="h-8 w-8 text-secondary" />
                      <Badge>Best Value</Badge>
                    </div>
                    <CardTitle>3kW System</CardTitle>
                    <CardDescription>Ideal for medium homes</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-2xl font-bold text-primary">₹1,35,000 - ₹1,65,000</div>
                    <div className="text-sm text-muted-foreground">After subsidy: ₹81,000 - ₹1,11,000</div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Monthly Generation:</span>
                        <span className="font-medium">360-450 units</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Space Required:</span>
                        <span className="font-medium">300 sqft</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Panel Warranty:</span>
                        <span className="font-medium">25 years</span>
                      </div>
                    </div>

                    <Button className="w-full">
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <Sun className="h-8 w-8 text-secondary" />
                    <CardTitle>5kW System</CardTitle>
                    <CardDescription>Great for large homes</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-2xl font-bold text-primary">₹2,25,000 - ₹2,75,000</div>
                    <div className="text-sm text-muted-foreground">After subsidy: ₹1,35,000 - ₹1,85,000</div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Monthly Generation:</span>
                        <span className="font-medium">600-750 units</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Space Required:</span>
                        <span className="font-medium">500 sqft</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Panel Warranty:</span>
                        <span className="font-medium">25 years</span>
                      </div>
                    </div>

                    <Button className="w-full bg-transparent" variant="outline">
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <Sun className="h-8 w-8 text-secondary" />
                    <CardTitle>10kW System</CardTitle>
                    <CardDescription>Maximum capacity</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-2xl font-bold text-primary">₹4,50,000 - ₹5,50,000</div>
                    <div className="text-sm text-muted-foreground">After subsidy: ₹2,70,000 - ₹3,70,000</div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Monthly Generation:</span>
                        <span className="font-medium">1200-1500 units</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Space Required:</span>
                        <span className="font-medium">1000 sqft</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Panel Warranty:</span>
                        <span className="font-medium">25 years</span>
                      </div>
                    </div>

                    <Button className="w-full bg-transparent" variant="outline">
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="off-grid" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="font-display text-3xl font-bold text-primary mb-4">Off-Grid Solar Systems</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Independent power systems with battery backup. Perfect for areas with unreliable grid supply or
                  complete energy independence.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Battery className="h-8 w-8 text-secondary" />
                      <Badge variant="secondary">Compact</Badge>
                    </div>
                    <CardTitle>1kW Off-Grid</CardTitle>
                    <CardDescription>Basic power backup</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-2xl font-bold text-primary">₹65,000 - ₹85,000</div>
                    <div className="text-sm text-muted-foreground">Includes battery & inverter</div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Battery Capacity:</span>
                        <span className="font-medium">100Ah</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Backup Hours:</span>
                        <span className="font-medium">4-6 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Load Capacity:</span>
                        <span className="font-medium">800W</span>
                      </div>
                    </div>

                    <Button className="w-full bg-transparent" variant="outline">
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Battery className="h-8 w-8 text-secondary" />
                      <Badge>Recommended</Badge>
                    </div>
                    <CardTitle>3kW Off-Grid</CardTitle>
                    <CardDescription>Complete home solution</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-2xl font-bold text-primary">₹1,95,000 - ₹2,45,000</div>
                    <div className="text-sm text-muted-foreground">Includes battery & inverter</div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Battery Capacity:</span>
                        <span className="font-medium">300Ah</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Backup Hours:</span>
                        <span className="font-medium">6-8 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Load Capacity:</span>
                        <span className="font-medium">2400W</span>
                      </div>
                    </div>

                    <Button className="w-full">
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <Battery className="h-8 w-8 text-secondary" />
                    <CardTitle>5kW Off-Grid</CardTitle>
                    <CardDescription>Premium independence</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-2xl font-bold text-primary">₹3,25,000 - ₹3,95,000</div>
                    <div className="text-sm text-muted-foreground">Includes battery & inverter</div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Battery Capacity:</span>
                        <span className="font-medium">500Ah</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Backup Hours:</span>
                        <span className="font-medium">8-10 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Load Capacity:</span>
                        <span className="font-medium">4000W</span>
                      </div>
                    </div>

                    <Button className="w-full bg-transparent" variant="outline">
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="hybrid" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="font-display text-3xl font-bold text-primary mb-4">Hybrid Solar Systems</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Best of both worlds - grid connection with battery backup. Enjoy net metering benefits while having
                  power during outages.
                </p>
              </div>

              <div className="text-center py-12">
                <Zap className="h-16 w-16 text-secondary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-4">Coming Soon</h3>
                <p className="text-muted-foreground mb-6">
                  We're working on bringing you the latest hybrid solar technology. Get notified when it's available.
                </p>
                <Button asChild>
                  <Link href="/contact">Get Notified</Link>
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">System Comparison</h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-background rounded-lg overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left p-4 font-semibold">Feature</th>
                  <th className="text-center p-4 font-semibold">On-Grid</th>
                  <th className="text-center p-4 font-semibold">Off-Grid</th>
                  <th className="text-center p-4 font-semibold">Hybrid</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-4 font-medium">Grid Connection</td>
                  <td className="p-4 text-center">✓</td>
                  <td className="p-4 text-center">✗</td>
                  <td className="p-4 text-center">✓</td>
                </tr>
                <tr className="border-t bg-muted/20">
                  <td className="p-4 font-medium">Battery Backup</td>
                  <td className="p-4 text-center">✗</td>
                  <td className="p-4 text-center">✓</td>
                  <td className="p-4 text-center">✓</td>
                </tr>
                <tr className="border-t">
                  <td className="p-4 font-medium">Net Metering</td>
                  <td className="p-4 text-center">✓</td>
                  <td className="p-4 text-center">✗</td>
                  <td className="p-4 text-center">✓</td>
                </tr>
                <tr className="border-t bg-muted/20">
                  <td className="p-4 font-medium">Government Subsidy</td>
                  <td className="p-4 text-center">✓</td>
                  <td className="p-4 text-center">✗</td>
                  <td className="p-4 text-center">✓</td>
                </tr>
                <tr className="border-t">
                  <td className="p-4 font-medium">Power During Outages</td>
                  <td className="p-4 text-center">✗</td>
                  <td className="p-4 text-center">✓</td>
                  <td className="p-4 text-center">✓</td>
                </tr>
                <tr className="border-t bg-muted/20">
                  <td className="p-4 font-medium">Installation Cost</td>
                  <td className="p-4 text-center">Low</td>
                  <td className="p-4 text-center">Medium</td>
                  <td className="p-4 text-center">High</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Warranties & Certifications */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">Quality Assurance</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Premium Warranties</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• 25 years panel performance warranty</li>
                  <li>• 5 years inverter warranty</li>
                  <li>• 10 years mounting structure warranty</li>
                  <li>• 2 years installation warranty</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Award className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Certifications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• MNRE approved components</li>
                  <li>• IEC certified solar panels</li>
                  <li>• BIS marked inverters</li>
                  <li>• ISO certified installation</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Sun className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Performance Guarantee</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• 90% efficiency in year 10</li>
                  <li>• 80% efficiency in year 25</li>
                  <li>• Annual maintenance included</li>
                  <li>• Performance monitoring</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Ready to Choose Your Solar Solution?</h2>
          <p className="text-xl mb-8 opacity-90">
            Get a personalized recommendation based on your energy needs and roof space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Get Site Survey</Link>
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
