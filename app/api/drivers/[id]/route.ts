import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { name, currentShiftHours, past7DayWorkHours, isActive } = await request.json()

    const driver = await db.updateDriver(params.id, {
      name,
      currentShiftHours,
      past7DayWorkHours,
      isActive,
    })

    if (!driver) {
      return NextResponse.json({ error: "Driver not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, driver })
  } catch (error) {
    console.error("Failed to update driver:", error)
    return NextResponse.json({ error: "Failed to update driver" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const success = await db.deleteDriver(params.id)

    if (!success) {
      return NextResponse.json({ error: "Driver not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to delete driver:", error)
    return NextResponse.json({ error: "Failed to delete driver" }, { status: 500 })
  }
}
