"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Sun, Calculator, Download, Info, Zap, TrendingUp, Leaf, AlertTriangle } from "lucide-react"
import Link from "next/link"
import {
  calculateSolarSystem,
  formatCurrency,
  formatNumber,
  type CalculatorInputs,
  type CalculatorResults,
} from "@/lib/calc"
import type { SolarState, SystemType } from "@/lib/assumptions"

export default function CalculatorPage() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    monthlyBill: 3000,
    state: "maharashtra",
    rooftopArea: 500,
    systemType: "onGrid",
    phase: "single",
  })

  const [results, setResults] = useState<CalculatorResults | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const handleCalculate = () => {
    setIsCalculating(true)

    // Simulate calculation delay for better UX
    setTimeout(() => {
      const calculationResults = calculateSolarSystem(inputs)
      setResults(calculationResults)
      setIsCalculating(false)
    }, 1000)
  }

  const handleInputChange = (field: keyof CalculatorInputs, value: any) => {
    setInputs((prev) => ({ ...prev, [field]: value }))
    // Clear results when inputs change
    if (results) setResults(null)
  }

  const handleExportPDF = () => {
    // TODO: Implement PDF export functionality
    alert("PDF export functionality will be implemented in the next phase")
  }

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
            <Link href="/calculator" className="text-sm font-medium text-primary">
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
            Accurate Calculations • Real-time Results • Expert Assumptions
          </Badge>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            Solar Savings Calculator
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Calculate your potential savings, system size, and return on investment with our comprehensive solar
            calculator. Get instant results based on your specific requirements.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Input Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-6 w-6 text-secondary" />
                  System Calculator
                </CardTitle>
                <CardDescription>
                  Enter your details below to get a personalized solar system recommendation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="monthlyBill" className="flex items-center gap-2">
                      Monthly Electricity Bill (₹)
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-4 w-4 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Your average monthly electricity bill amount</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Label>
                    <Input
                      id="monthlyBill"
                      type="number"
                      value={inputs.monthlyBill}
                      onChange={(e) => handleInputChange("monthlyBill", Number(e.target.value))}
                      placeholder="3000"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Select
                      value={inputs.state}
                      onValueChange={(value) => handleInputChange("state", value as SolarState)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="maharashtra">Maharashtra</SelectItem>
                        <SelectItem value="gujarat">Gujarat</SelectItem>
                        <SelectItem value="rajasthan">Rajasthan</SelectItem>
                        <SelectItem value="karnataka">Karnataka</SelectItem>
                        <SelectItem value="tamilnadu">Tamil Nadu</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rooftopArea" className="flex items-center gap-2">
                      Rooftop Area (sqft)
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-4 w-4 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Available shadow-free rooftop area for solar panels</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Label>
                    <Input
                      id="rooftopArea"
                      type="number"
                      value={inputs.rooftopArea}
                      onChange={(e) => handleInputChange("rooftopArea", Number(e.target.value))}
                      placeholder="500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="systemType">System Type</Label>
                    <Select
                      value={inputs.systemType}
                      onValueChange={(value) => handleInputChange("systemType", value as SystemType)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select system type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="onGrid">On-Grid (Grid-tied)</SelectItem>
                        <SelectItem value="offGrid">Off-Grid (Battery backup)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="desiredCapacity">Desired Capacity (kW) - Optional</Label>
                    <Select
                      value={inputs.desiredCapacity?.toString() || "auto"}
                      onValueChange={(value) => handleInputChange("desiredCapacity", value ? Number(value) : undefined)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Auto-suggest based on bill" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">Auto-suggest</SelectItem>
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

                  <div className="space-y-2">
                    <Label htmlFor="phase">Electrical Phase</Label>
                    <Select
                      value={inputs.phase}
                      onValueChange={(value) => handleInputChange("phase", value as "single" | "three")}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select phase" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single">Single Phase</SelectItem>
                        <SelectItem value="three">Three Phase</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button className="w-full" size="lg" onClick={handleCalculate} disabled={isCalculating}>
                  {isCalculating ? (
                    <>
                      <Calculator className="h-5 w-5 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-5 w-5 mr-2" />
                      Calculate Solar System
                    </>
                  )}
                </Button>

                <div className="text-xs text-muted-foreground">
                  * All calculations are based on documented assumptions and current market rates. Actual results may
                  vary based on site conditions and final system design.
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            <div className="space-y-6">
              {results ? (
                <>
                  {/* Warnings */}
                  {results.warnings.length > 0 && (
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        <ul className="list-disc list-inside space-y-1">
                          {results.warnings.map((warning, index) => (
                            <li key={index}>{warning}</li>
                          ))}
                        </ul>
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Results Tabs */}
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="financial">Financial</TabsTrigger>
                      <TabsTrigger value="technical">Technical</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Sun className="h-5 w-5 text-secondary" />
                            System Overview
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-muted rounded-lg">
                              <div className="text-2xl font-bold text-primary">{results.actualCapacity} kW</div>
                              <div className="text-sm text-muted-foreground">Recommended Size</div>
                            </div>
                            <div className="text-center p-4 bg-muted rounded-lg">
                              <div className="text-2xl font-bold text-secondary">
                                {formatNumber(results.monthlyGeneration)}
                              </div>
                              <div className="text-sm text-muted-foreground">Units/Month</div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-muted rounded-lg">
                              <div className="text-2xl font-bold text-primary">
                                {formatCurrency(results.monthlySavings)}
                              </div>
                              <div className="text-sm text-muted-foreground">Monthly Savings</div>
                            </div>
                            <div className="text-center p-4 bg-muted rounded-lg">
                              <div className="text-2xl font-bold text-secondary">{results.paybackPeriod} years</div>
                              <div className="text-sm text-muted-foreground">Payback Period</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="financial" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-secondary" />
                            Financial Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span>System Cost:</span>
                              <span className="font-medium">{formatCurrency(results.systemCost)}</span>
                            </div>
                            <div className="flex justify-between text-green-600">
                              <span>Total Subsidy:</span>
                              <span className="font-medium">-{formatCurrency(results.totalSubsidy)}</span>
                            </div>
                            <div className="flex justify-between border-t pt-2">
                              <span className="font-semibold">Net Cost:</span>
                              <span className="font-semibold">{formatCurrency(results.netCost)}</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="text-center p-4 bg-muted rounded-lg">
                              <div className="text-xl font-bold text-primary">{formatCurrency(results.monthlyEMI)}</div>
                              <div className="text-sm text-muted-foreground">Monthly EMI</div>
                            </div>
                            <div className="text-center p-4 bg-muted rounded-lg">
                              <div className="text-xl font-bold text-secondary">{results.roi}%</div>
                              <div className="text-sm text-muted-foreground">Annual ROI</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="technical" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Zap className="h-5 w-5 text-secondary" />
                            Technical Details
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-sm text-muted-foreground">Annual Generation</div>
                              <div className="font-semibold">{formatNumber(results.annualGeneration)} kWh</div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">Space Required</div>
                              <div className="font-semibold">{results.spaceRequired} sqft</div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-sm text-muted-foreground">System Type</div>
                              <div className="font-semibold capitalize">{inputs.systemType}</div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">CO₂ Saved/Year</div>
                              <div className="font-semibold text-green-600">{formatNumber(results.co2Saved)} kg</div>
                            </div>
                          </div>

                          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                            <div className="flex items-center gap-2 mb-2">
                              <Leaf className="h-5 w-5 text-green-600" />
                              <span className="font-semibold text-green-800">Environmental Impact</span>
                            </div>
                            <div className="text-sm text-green-700">
                              Your solar system will save approximately {formatNumber(results.co2Saved * 25)} kg of CO₂
                              over 25 years, equivalent to planting {Math.round((results.co2Saved * 25) / 22)} trees.
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>

                  {/* Export Button */}
                  <Button onClick={handleExportPDF} variant="outline" className="w-full bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Export Results as PDF
                  </Button>
                </>
              ) : (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Calculator className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Ready to Calculate</h3>
                    <p className="text-muted-foreground">
                      Fill in your details and click "Calculate Solar System" to see your personalized results.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Assumptions */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-primary">Calculation Assumptions</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Solar Irradiation</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1">
                  <li>Maharashtra: 5.2 kWh/m²/day</li>
                  <li>Gujarat: 5.8 kWh/m²/day</li>
                  <li>Rajasthan: 6.1 kWh/m²/day</li>
                  <li>Karnataka: 5.4 kWh/m²/day</li>
                  <li>Tamil Nadu: 5.3 kWh/m²/day</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">System Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1">
                  <li>Performance Ratio: 80%</li>
                  <li>Panel Degradation: 0.5%/year</li>
                  <li>Panel Wattage: 540W</li>
                  <li>Space per kW: 100 sqft</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Financial Parameters</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1">
                  <li>Electricity Tariff: ₹7.5/unit</li>
                  <li>Loan Interest: 10.5% p.a.</li>
                  <li>Loan Tenure: 10 years</li>
                  <li>Tariff Escalation: 6%/year</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground">
              All assumptions are based on current market conditions and industry standards. Actual performance may vary
              based on site-specific conditions.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Ready to Install Your Solar System?</h2>
          <p className="text-xl mb-8 opacity-90">
            Get a detailed site survey and accurate quote based on your specific requirements.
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
              <Link href="/subsidy">Check Subsidy</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
