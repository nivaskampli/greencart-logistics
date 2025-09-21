import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET() {
  try {
    const drivers = await db.getDrivers()
    return NextResponse.json({ success: true, drivers })
  } catch (error) {
    console.error("Failed to fetch drivers:", error)
    return NextResponse.json({ error: "Failed to fetch drivers" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, currentShiftHours, past7DayWorkHours, isActive } = await request.json()

    if (!name || currentShiftHours < 0 || past7DayWorkHours < 0) {
      return NextResponse.json({ error: "Invalid driver data" }, { status: 400 })
    }

    const driver = await db.createDriver({
      name,
      currentShiftHours,
      past7DayWorkHours,
      isActive,
    })

    return NextResponse.json({ success: true, driver })
  } catch (error) {
    console.error("Failed to create driver:", error)
    return NextResponse.json({ error: "Failed to create driver" }, { status: 500 })
  }
}
