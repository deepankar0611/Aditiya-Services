import { neon } from "@neondatabase/serverless"

// Lazy initialization to avoid build-time errors when DATABASE_URL is not set
let sql: ReturnType<typeof neon> | null = null

function getSql() {
  if (!sql) {
    const databaseUrl = process.env.DATABASE_URL
    if (!databaseUrl) {
      // For development/build time, return a mock function that throws a helpful error
      console.warn("DATABASE_URL environment variable is not set. Database operations will fail.")
      throw new Error("DATABASE_URL environment variable is not set. Please set it in your .env.local file.")
    }
    sql = neon(databaseUrl)
  }
  return sql
}

export interface Lead {
  id?: number
  created_at?: string
  updated_at?: string
  name: string
  email: string
  phone: string
  state?: string
  city?: string
  address?: string
  pincode?: string
  source: "contact_form" | "calculator" | "subsidy_check" | "loan_precheck"
  lead_type: "inquiry" | "quote_request" | "callback_request"
  form_data?: any
  status?: "new" | "contacted" | "qualified" | "converted" | "closed"
  notes?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  referrer?: string
  ip_address?: string
}

export interface CalculatorResult {
  id?: number
  created_at?: string
  lead_id?: number
  monthly_bill: number
  state: string
  rooftop_area: number
  phase_type: string
  desired_size: number
  suggested_size: number
  monthly_generation: number
  capex: number
  subsidy_amount: number
  net_cost: number
  payback_years: number
  roi_percentage: number
  co2_saved: number
  loan_amount?: number
  emi_amount?: number
  loan_tenure?: number
  calculation_data?: any
}

export async function createLead(lead: Lead): Promise<number> {
  const db = getSql()
  const result = await db`
    INSERT INTO leads (
      name, email, phone, state, city, address, pincode,
      source, lead_type, form_data, status, notes,
      utm_source, utm_medium, utm_campaign, referrer, ip_address
    ) VALUES (
      ${lead.name}, ${lead.email}, ${lead.phone}, ${lead.state}, ${lead.city}, 
      ${lead.address}, ${lead.pincode}, ${lead.source}, ${lead.lead_type}, 
      ${JSON.stringify(lead.form_data)}, ${lead.status || "new"}, ${lead.notes},
      ${lead.utm_source}, ${lead.utm_medium}, ${lead.utm_campaign}, 
      ${lead.referrer}, ${lead.ip_address}
    ) RETURNING id
  `
  return result[0].id
}

export async function saveCalculatorResult(result: CalculatorResult): Promise<number> {
  const db = getSql()
  const dbResult = await db`
    INSERT INTO calculator_results (
      lead_id, monthly_bill, state, rooftop_area, phase_type, desired_size,
      suggested_size, monthly_generation, capex, subsidy_amount, net_cost,
      payback_years, roi_percentage, co2_saved, loan_amount, emi_amount,
      loan_tenure, calculation_data
    ) VALUES (
      ${result.lead_id}, ${result.monthly_bill}, ${result.state}, ${result.rooftop_area},
      ${result.phase_type}, ${result.desired_size}, ${result.suggested_size},
      ${result.monthly_generation}, ${result.capex}, ${result.subsidy_amount},
      ${result.net_cost}, ${result.payback_years}, ${result.roi_percentage},
      ${result.co2_saved}, ${result.loan_amount}, ${result.emi_amount},
      ${result.loan_tenure}, ${JSON.stringify(result.calculation_data)}
    ) RETURNING id
  `
  return dbResult[0].id
}

export async function getLeads(limit = 50, offset = 0) {
  const db = getSql()
  return await db`
    SELECT * FROM leads 
    ORDER BY created_at DESC 
    LIMIT ${limit} OFFSET ${offset}
  `
}

export async function updateLeadStatus(id: number, status: string, notes?: string) {
  const db = getSql()
  return await db`
    UPDATE leads 
    SET status = ${status}, notes = ${notes}, updated_at = NOW()
    WHERE id = ${id}
  `
}
