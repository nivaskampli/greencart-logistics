import { NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET() {
  try {
    const simulationResults = await db.getSimulationResults()

    return NextResponse.json({
      success: true,
      results: simulationResults,
    })
  } catch (error) {
    console.error("Failed to fetch simulation history:", error)
    return NextResponse.json({ error: "Failed to fetch simulation history" }, { status: 500 })
  }
}
