"use server"

import { createLead, saveCalculatorResult, type Lead, type CalculatorResult } from "./database"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

function getClientIP(): string {
  const headersList = headers()
  const forwarded = headersList.get("x-forwarded-for")
  const realIP = headersList.get("x-real-ip")

  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }
  if (realIP) {
    return realIP
  }
  return "0.0.0.0"
}

function getUTMParams(): { utm_source?: string; utm_medium?: string; utm_campaign?: string; referrer?: string } {
  const headersList = headers()
  const referrer = headersList.get("referer")

  // In a real app, you'd parse UTM params from the referrer or store them in session
  return {
    referrer: referrer || undefined,
  }
}

export async function submitContactForm(formData: FormData) {
  try {
    const firstName = formData.get("firstName") as string
    const lastName = formData.get("lastName") as string
    const name = `${firstName} ${lastName}`.trim()
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const state = formData.get("state") as string
    const city = formData.get("city") as string
    const message = formData.get("message") as string
    const leadType = formData.get("leadType") as string
    const systemType = formData.get("systemType") as string
    const systemSize = formData.get("systemSize") as string
    const monthlyBill = formData.get("monthlyBill") as string

    if (!firstName || !lastName || !email || !phone) {
      throw new Error("Name, email, and phone are required")
    }

    const utmParams = getUTMParams()

    const lead: Lead = {
      name,
      email,
      phone,
      state,
      city,
      source: "contact_form",
      lead_type: (leadType as any) || "inquiry",
      form_data: {
        message,
        systemType,
        systemSize,
        monthlyBill,
        firstName,
        lastName,
      },
      ip_address: getClientIP(),
      ...utmParams,
    }

    try {
      const leadId = await createLead(lead)
      console.log("Lead created successfully:", leadId)
    } catch (dbError) {
      console.error("Database error (continuing without saving):", dbError)
      // Continue without failing - this allows the form to work even without database
    }

    // TODO: Send email notification
    // TODO: Send WhatsApp notification

    redirect("/contact/success")
  } catch (error) {
    console.error("Error submitting contact form:", error)
    redirect("/contact/error")
  }
}

export async function submitSubsidyCheck(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const state = formData.get("state") as string
    const systemSize = formData.get("systemSize") as string
    const rooftopType = formData.get("rooftopType") as string

    if (!name || !email || !phone || !state) {
      throw new Error("All fields are required")
    }

    const utmParams = getUTMParams()

    const lead: Lead = {
      name,
      email,
      phone,
      state,
      source: "subsidy_check",
      lead_type: "quote_request",
      form_data: { systemSize, rooftopType },
      ip_address: getClientIP(),
      ...utmParams,
    }

    try {
      const leadId = await createLead(lead)
      return { success: true, leadId }
    } catch (dbError) {
      console.error("Database error (continuing without saving):", dbError)
      return { success: true, leadId: null }
    }
  } catch (error) {
    console.error("Error submitting subsidy check:", error)
    return { success: false, error: "Failed to submit form" }
  }
}

export async function submitLoanPrecheck(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const monthlyIncome = formData.get("monthlyIncome") as string
    const employmentType = formData.get("employmentType") as string
    const loanAmount = formData.get("loanAmount") as string

    if (!name || !email || !phone) {
      throw new Error("Name, email, and phone are required")
    }

    const utmParams = getUTMParams()

    const lead: Lead = {
      name,
      email,
      phone,
      source: "loan_precheck",
      lead_type: "quote_request",
      form_data: { monthlyIncome, employmentType, loanAmount },
      ip_address: getClientIP(),
      ...utmParams,
    }

    try {
      const leadId = await createLead(lead)
      return { success: true, leadId }
    } catch (dbError) {
      console.error("Database error (continuing without saving):", dbError)
      return { success: true, leadId: null }
    }
  } catch (error) {
    console.error("Error submitting loan precheck:", error)
    return { success: false, error: "Failed to submit form" }
  }
}

export async function saveCalculatorData(calculatorData: any, leadData?: Partial<Lead>) {
  try {
    let leadId: number | undefined

    // Create lead if contact info provided
    if (leadData && leadData.name && leadData.email && leadData.phone) {
      const utmParams = getUTMParams()

      const lead: Lead = {
        ...leadData,
        source: "calculator",
        lead_type: "quote_request",
        ip_address: getClientIP(),
        ...utmParams,
      }

      try {
        leadId = await createLead(lead)
      } catch (dbError) {
        console.error("Database error (continuing without saving lead):", dbError)
      }
    }

    // Save calculator result
    const result: CalculatorResult = {
      lead_id: leadId,
      monthly_bill: calculatorData.monthlyBill,
      state: calculatorData.state,
      rooftop_area: calculatorData.rooftopArea,
      phase_type: calculatorData.phaseType,
      desired_size: calculatorData.desiredSize,
      suggested_size: calculatorData.results.suggestedSize,
      monthly_generation: calculatorData.results.monthlyGeneration,
      capex: calculatorData.results.capex,
      subsidy_amount: calculatorData.results.subsidyAmount,
      net_cost: calculatorData.results.netCost,
      payback_years: calculatorData.results.paybackYears,
      roi_percentage: calculatorData.results.roiPercentage,
      co2_saved: calculatorData.results.co2Saved,
      loan_amount: calculatorData.results.loanAmount,
      emi_amount: calculatorData.results.emiAmount,
      loan_tenure: calculatorData.results.loanTenure,
      calculation_data: calculatorData,
    }

    try {
      const resultId = await saveCalculatorResult(result)
      return { success: true, leadId, resultId }
    } catch (dbError) {
      console.error("Database error (continuing without saving result):", dbError)
      return { success: true, leadId, resultId: null }
    }
  } catch (error) {
    console.error("Error saving calculator data:", error)
    return { success: false, error: "Failed to save data" }
  }
}
