const { neon } = require("@neondatabase/serverless")

async function setupDatabase() {
  try {
    console.log("🚀 Setting up Aditya Services database...")

    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is required")
    }

    const sql = neon(process.env.DATABASE_URL)

    // Test connection
    console.log("📡 Testing database connection...")
    await sql`SELECT 1`
    console.log("✅ Database connection successful")

    // Create leads table
    console.log("📋 Creating leads table...")
    await sql`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        
        -- Contact Information
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        
        -- Location
        state VARCHAR(100),
        city VARCHAR(100),
        address TEXT,
        pincode VARCHAR(10),
        
        -- Lead Source & Type
        source VARCHAR(50) NOT NULL,
        lead_type VARCHAR(50) NOT NULL,
        
        -- Additional Data (JSON for flexibility)
        form_data JSONB,
        
        -- Status
        status VARCHAR(50) DEFAULT 'new',
        notes TEXT,
        
        -- Tracking
        utm_source VARCHAR(100),
        utm_medium VARCHAR(100),
        utm_campaign VARCHAR(100),
        referrer VARCHAR(500),
        ip_address INET
      )
    `

    // Create calculator results table
    console.log("🧮 Creating calculator_results table...")
    await sql`
      CREATE TABLE IF NOT EXISTS calculator_results (
        id SERIAL PRIMARY KEY,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        lead_id INTEGER REFERENCES leads(id),
        
        -- Input Parameters
        monthly_bill DECIMAL(10,2),
        state VARCHAR(100),
        rooftop_area DECIMAL(8,2),
        phase_type VARCHAR(20),
        desired_size DECIMAL(8,2),
        
        -- Calculated Results
        suggested_size DECIMAL(8,2),
        monthly_generation DECIMAL(10,2),
        capex DECIMAL(12,2),
        subsidy_amount DECIMAL(12,2),
        net_cost DECIMAL(12,2),
        payback_years DECIMAL(4,2),
        roi_percentage DECIMAL(5,2),
        co2_saved DECIMAL(10,2),
        
        -- Loan Details (if applicable)
        loan_amount DECIMAL(12,2),
        emi_amount DECIMAL(10,2),
        loan_tenure INTEGER,
        
        -- Full calculation data
        calculation_data JSONB
      )
    `

    // Create indexes for better performance
    console.log("🔍 Creating database indexes...")
    await sql`CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at)`
    await sql`CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source)`
    await sql`CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status)`
    await sql`CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email)`
    await sql`CREATE INDEX IF NOT EXISTS idx_calculator_results_lead_id ON calculator_results(lead_id)`

    console.log("✅ Database setup completed successfully!")
    console.log("📊 Tables created:")
    console.log("   - leads (for contact form submissions)")
    console.log("   - calculator_results (for calculator data)")
    console.log("🔍 Indexes created for optimal performance")
  } catch (error) {
    console.error("❌ Database setup failed:", error.message)
    process.exit(1)
  }
}

// Run setup if called directly
if (require.main === module) {
  setupDatabase()
}

module.exports = { setupDatabase }
