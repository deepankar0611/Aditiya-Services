import { SOLAR_ASSUMPTIONS, type SolarState, type SystemType } from "./assumptions"

export interface CalculatorInputs {
  monthlyBill: number
  state: SolarState
  rooftopArea: number
  systemType: SystemType
  desiredCapacity?: number
  phase: "single" | "three"
}

export interface CalculatorResults {
  suggestedCapacity: number
  actualCapacity: number
  monthlyGeneration: number
  annualGeneration: number
  systemCost: number
  centralSubsidy: number
  stateSubsidy: number
  totalSubsidy: number
  netCost: number
  monthlyEMI: number
  paybackPeriod: number
  roi: number
  co2Saved: number
  monthlySavings: number
  annualSavings: number
  spaceRequired: number
  feasible: boolean
  warnings: string[]
}

/**
 * Calculate suggested system capacity based on monthly electricity bill
 */
export function calculateSuggestedCapacity(monthlyBill: number): number {
  const { billToCapacityRatio, minCapacity, maxCapacity } = SOLAR_ASSUMPTIONS.SIZING

  // Convert bill to capacity (₹1000 bill ≈ 0.8kW system)
  const suggestedKw = (monthlyBill / 1000) * billToCapacityRatio

  // Round to nearest standard size and apply limits
  const standardSizes = [1, 2, 3, 4, 5, 7.5, 10]
  const nearestSize = standardSizes.reduce((prev, curr) =>
    Math.abs(curr - suggestedKw) < Math.abs(prev - suggestedKw) ? curr : prev,
  )

  return Math.max(minCapacity, Math.min(maxCapacity, nearestSize))
}

/**
 * Calculate system cost based on capacity and type
 */
export function calculateSystemCost(capacity: number, systemType: SystemType): number {
  const costs = SOLAR_ASSUMPTIONS.SYSTEM_COST[systemType]

  // Find the appropriate cost bracket
  if (capacity <= 1) return costs[1] * capacity
  if (capacity <= 3) return costs[3] * capacity
  if (capacity <= 5) return costs[5] * capacity
  return costs[10] * capacity
}

/**
 * Calculate central government subsidy
 */
export function calculateCentralSubsidy(capacity: number): number {
  const { upTo3kW, above3kW, maxSubsidy } = SOLAR_ASSUMPTIONS.CENTRAL_SUBSIDY

  let subsidy = 0

  if (capacity <= 3) {
    subsidy = capacity * upTo3kW
  } else {
    subsidy = 3 * upTo3kW + (capacity - 3) * above3kW
  }

  return Math.min(subsidy, maxSubsidy)
}

/**
 * Calculate state subsidy
 */
export function calculateStateSubsidy(capacity: number, state: SolarState): number {
  const stateRate = SOLAR_ASSUMPTIONS.STATE_SUBSIDY[state] || SOLAR_ASSUMPTIONS.STATE_SUBSIDY.default
  return capacity * stateRate
}

/**
 * Calculate monthly solar generation
 */
export function calculateMonthlyGeneration(capacity: number, state: SolarState): number {
  const irradiation = SOLAR_ASSUMPTIONS.SOLAR_IRRADIATION[state] || SOLAR_ASSUMPTIONS.SOLAR_IRRADIATION.default
  const performanceRatio = SOLAR_ASSUMPTIONS.PERFORMANCE_RATIO

  // Daily generation = Capacity × Irradiation × Performance Ratio
  const dailyGeneration = capacity * irradiation * performanceRatio

  // Monthly generation (assuming 30 days)
  return dailyGeneration * 30
}

/**
 * Calculate EMI for solar loan
 */
export function calculateEMI(
  principal: number,
  rate: number = SOLAR_ASSUMPTIONS.LOAN.interestRate,
  tenure: number = SOLAR_ASSUMPTIONS.LOAN.tenure,
): number {
  const monthlyRate = rate / 12
  const months = tenure * 12

  if (monthlyRate === 0) return principal / months

  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1)

  return Math.round(emi)
}

/**
 * Calculate payback period in years
 */
export function calculatePaybackPeriod(netCost: number, annualSavings: number): number {
  if (annualSavings <= 0) return Number.POSITIVE_INFINITY
  return netCost / annualSavings
}

/**
 * Calculate ROI percentage
 */
export function calculateROI(netCost: number, annualSavings: number): number {
  if (netCost <= 0) return 0
  return (annualSavings / netCost) * 100
}

/**
 * Calculate CO2 savings per year
 */
export function calculateCO2Savings(annualGeneration: number): number {
  return annualGeneration * SOLAR_ASSUMPTIONS.CO2_FACTOR
}

/**
 * Check if installation is feasible
 */
export function checkFeasibility(capacity: number, rooftopArea: number): { feasible: boolean; warnings: string[] } {
  const warnings: string[] = []
  let feasible = true

  const requiredSpace = capacity * SOLAR_ASSUMPTIONS.SIZING.spacePerKw

  if (rooftopArea < requiredSpace) {
    feasible = false
    warnings.push(`Insufficient roof space. Required: ${requiredSpace} sqft, Available: ${rooftopArea} sqft`)
  }

  if (capacity < SOLAR_ASSUMPTIONS.SIZING.minCapacity) {
    warnings.push(`System size below minimum recommended capacity of ${SOLAR_ASSUMPTIONS.SIZING.minCapacity}kW`)
  }

  if (capacity > SOLAR_ASSUMPTIONS.SIZING.maxCapacity) {
    warnings.push(`System size exceeds maximum capacity of ${SOLAR_ASSUMPTIONS.SIZING.maxCapacity}kW`)
  }

  return { feasible, warnings }
}

/**
 * Main calculator function
 */
export function calculateSolarSystem(inputs: CalculatorInputs): CalculatorResults {
  const { monthlyBill, state, rooftopArea, systemType, desiredCapacity, phase } = inputs

  // Determine system capacity
  const suggestedCapacity = calculateSuggestedCapacity(monthlyBill)
  const actualCapacity = desiredCapacity || suggestedCapacity

  // Check feasibility
  const { feasible, warnings } = checkFeasibility(actualCapacity, rooftopArea)

  // Calculate generation
  const monthlyGeneration = calculateMonthlyGeneration(actualCapacity, state)
  const annualGeneration = monthlyGeneration * 12

  // Calculate costs
  const systemCost = calculateSystemCost(actualCapacity, systemType)
  const centralSubsidy = systemType === "onGrid" ? calculateCentralSubsidy(actualCapacity) : 0
  const stateSubsidy = systemType === "onGrid" ? calculateStateSubsidy(actualCapacity, state) : 0
  const totalSubsidy = centralSubsidy + stateSubsidy
  const netCost = systemCost - totalSubsidy

  // Calculate financing
  const monthlyEMI = calculateEMI(netCost)

  // Calculate savings
  const tariff = SOLAR_ASSUMPTIONS.ELECTRICITY_TARIFF.residential
  const monthlySavings = Math.min(monthlyGeneration * tariff, monthlyBill) // Can't save more than current bill
  const annualSavings = monthlySavings * 12

  // Calculate returns
  const paybackPeriod = calculatePaybackPeriod(netCost, annualSavings)
  const roi = calculateROI(netCost, annualSavings)

  // Environmental impact
  const co2Saved = calculateCO2Savings(annualGeneration)

  // Space requirements
  const spaceRequired = actualCapacity * SOLAR_ASSUMPTIONS.SIZING.spacePerKw

  return {
    suggestedCapacity,
    actualCapacity,
    monthlyGeneration: Math.round(monthlyGeneration),
    annualGeneration: Math.round(annualGeneration),
    systemCost,
    centralSubsidy,
    stateSubsidy,
    totalSubsidy,
    netCost,
    monthlyEMI,
    paybackPeriod: Math.round(paybackPeriod * 10) / 10, // Round to 1 decimal
    roi: Math.round(roi * 10) / 10,
    co2Saved: Math.round(co2Saved),
    monthlySavings: Math.round(monthlySavings),
    annualSavings: Math.round(annualSavings),
    spaceRequired,
    feasible,
    warnings,
  }
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Format number with Indian numbering system
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-IN").format(num)
}
