import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { SimulationEngine } from "@/lib/simulation-engine"
import type { SimulationInputs } from "@/lib/simulation-engine"

export async function POST(request: NextRequest) {
  try {
    const inputs: SimulationInputs = await request.json()

    // Validate inputs
    if (!inputs.availableDrivers || inputs.availableDrivers < 1 || inputs.availableDrivers > 10) {
      return NextResponse.json({ error: "Available drivers must be between 1 and 10" }, { status: 400 })
    }

    if (!inputs.maxHoursPerDriver || inputs.maxHoursPerDriver < 1 || inputs.maxHoursPerDriver > 12) {
      return NextResponse.json({ error: "Max hours per driver must be between 1 and 12" }, { status: 400 })
    }

    if (!inputs.routeStartTime || !inputs.routeStartTime.match(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)) {
      return NextResponse.json({ error: "Route start time must be in HH:MM format" }, { status: 400 })
    }

    // Get current data
    const drivers = await db.getDrivers()
    const routes = await db.getRoutes()
    const orders = await db.getOrders()

    // Check if we have enough drivers
    if (inputs.availableDrivers > drivers.length) {
      return NextResponse.json(
        { error: `Only ${drivers.length} drivers available, but ${inputs.availableDrivers} requested` },
        { status: 400 },
      )
    }

    // Reallocate orders based on simulation inputs
    const reallocatedOrders = SimulationEngine.reallocateOrders(orders, routes, inputs)

    // Calculate KPIs with new allocation
    const kpiData = SimulationEngine.calculateKPIs(drivers, routes, reallocatedOrders, inputs)

    // Save simulation result
    const simulationResult = await db.saveSimulationResult({
      totalProfit: kpiData.totalProfit,
      efficiencyScore: kpiData.efficiencyScore,
      onTimeDeliveries: kpiData.onTimeVsLateDeliveries.onTime,
      lateDeliveries: kpiData.onTimeVsLateDeliveries.late,
      totalDeliveries: kpiData.onTimeVsLateDeliveries.onTime + kpiData.onTimeVsLateDeliveries.late,
      fuelCostBreakdown: kpiData.fuelCostBreakdown,
      simulationInputs: inputs,
    })

    return NextResponse.json({
      success: true,
      kpiData,
      simulationId: simulationResult.id,
      message: "Simulation completed successfully",
    })
  } catch (error) {
    console.error("Simulation error:", error)
    return NextResponse.json({ error: "Simulation failed" }, { status: 500 })
  }
}
