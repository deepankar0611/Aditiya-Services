import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Check database connection only if DATABASE_URL is available
    let databaseStatus = "not_configured"
    
    if (process.env.DATABASE_URL) {
      try {
        const { neon } = await import("@neondatabase/serverless")
        const sql = neon(process.env.DATABASE_URL)
        await sql`SELECT 1`
        databaseStatus = "connected"
      } catch (dbError) {
        databaseStatus = "disconnected"
        console.error("Database connection failed:", dbError)
      }
    }

    return NextResponse.json({
      status: databaseStatus === "connected" ? "healthy" : "degraded",
      timestamp: new Date().toISOString(),
      services: {
        database: databaseStatus,
        api: "operational",
      },
    })
  } catch (error) {
    console.error("Health check failed:", error)

    return NextResponse.json(
      {
        status: "unhealthy",
        timestamp: new Date().toISOString(),
        services: {
          database: "unknown",
          api: "error",
        },
        error: process.env.NODE_ENV === "development" ? error.message : "Service unavailable",
      },
      { status: 503 },
    )
  }
}
