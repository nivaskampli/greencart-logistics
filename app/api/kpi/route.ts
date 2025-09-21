import { NextResponse } from "next/server"
import { db } from "@/lib/database"
import { SimulationEngine } from "@/lib/simulation-engine"

export async function GET() {
  try {
    // Get current data
    const drivers = await db.getDrivers()
    const routes = await db.getRoutes()
    const orders = await db.getOrders()

    // Default simulation inputs for initial KPI calculation
    const defaultInputs = {
      availableDrivers: Math.min(drivers.length, 3),
      routeStartTime: "09:00",
      maxHoursPerDriver: 8,
    }

    // Calculate KPIs using simulation engine
    const kpiData = SimulationEngine.calculateKPIs(drivers, routes, orders, defaultInputs)

    return NextResponse.json(kpiData)
  } catch (error) {
    console.error("KPI calculation error:", error)
    return NextResponse.json({ error: "Failed to calculate KPIs" }, { status: 500 })
  }
}
