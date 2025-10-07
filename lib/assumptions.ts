/**
 * Solar Calculator Assumptions and Constants
 * All calculations are based on these documented assumptions
 */

export const SOLAR_ASSUMPTIONS = {
  // Solar irradiation data (kWh/m²/day) by state
  SOLAR_IRRADIATION: {
    maharashtra: 5.2,
    gujarat: 5.8,
    rajasthan: 6.1,
    karnataka: 5.4,
    tamilnadu: 5.3,
    default: 5.5,
  },

  // Performance factors
  PERFORMANCE_RATIO: 0.8, // 80% system efficiency (includes losses)
  DEGRADATION_RATE: 0.005, // 0.5% per year panel degradation

  // System specifications
  PANEL_WATTAGE: 540, // Watts per panel
  PANEL_AREA: 2.6, // Square meters per panel
  SQFT_TO_SQM: 0.092903, // Conversion factor

  // Financial assumptions
  ELECTRICITY_TARIFF: {
    residential: 7.5, // ₹ per unit average
    commercial: 9.2,
  },
  TARIFF_ESCALATION: 0.06, // 6% annual increase

  // System costs (₹ per kW)
  SYSTEM_COST: {
    onGrid: {
      1: 50000,
      3: 45000,
      5: 42000,
      10: 40000,
    },
    offGrid: {
      1: 75000,
      3: 65000,
      5: 60000,
    },
  },

  // Subsidy rates (₹ per kW)
  CENTRAL_SUBSIDY: {
    upTo3kW: 18000,
    above3kW: 9000,
    maxCapacity: 10,
    maxSubsidy: 78000,
  },

  // State subsidies (₹ per kW)
  STATE_SUBSIDY: {
    maharashtra: 10000,
    gujarat: 15000,
    rajasthan: 12000,
    karnataka: 8000,
    tamilnadu: 20000,
    default: 0,
  },

  // Loan parameters
  LOAN: {
    interestRate: 0.105, // 10.5% annual
    tenure: 10, // years
    processingFee: 0.01, // 1%
  },

  // Environmental factors
  CO2_FACTOR: 0.82, // kg CO2 per kWh (India grid emission factor)

  // System sizing recommendations
  SIZING: {
    // kW per ₹1000 monthly bill
    billToCapacityRatio: 0.8,
    // Minimum and maximum system sizes
    minCapacity: 1,
    maxCapacity: 10,
    // Space requirement (sqft per kW)
    spacePerKw: 100,
  },
} as const

export type SolarState = keyof typeof SOLAR_ASSUMPTIONS.SOLAR_IRRADIATION
export type SystemType = "onGrid" | "offGrid"
