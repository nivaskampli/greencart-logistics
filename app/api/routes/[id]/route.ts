import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { routeId, distanceKm, trafficLevel, baseTimeMinutes } = await request.json()

    const route = await db.updateRoute(params.id, {
      routeId,
      distanceKm,
      trafficLevel,
      baseTimeMinutes,
    })

    if (!route) {
      return NextResponse.json({ error: "Route not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, route })
  } catch (error) {
    console.error("Failed to update route:", error)
    return NextResponse.json({ error: "Failed to update route" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const success = await db.deleteRoute(params.id)

    if (!success) {
      return NextResponse.json({ error: "Route not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to delete route:", error)
    return NextResponse.json({ error: "Failed to delete route" }, { status: 500 })
  }
}
