import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET() {
  try {
    const routes = await db.getRoutes()
    return NextResponse.json({ success: true, routes })
  } catch (error) {
    console.error("Failed to fetch routes:", error)
    return NextResponse.json({ error: "Failed to fetch routes" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { routeId, distanceKm, trafficLevel, baseTimeMinutes } = await request.json()

    if (!routeId || distanceKm <= 0 || baseTimeMinutes <= 0 || !["Low", "Medium", "High"].includes(trafficLevel)) {
      return NextResponse.json({ error: "Invalid route data" }, { status: 400 })
    }

    const route = await db.createRoute({
      routeId,
      distanceKm,
      trafficLevel,
      baseTimeMinutes,
    })

    return NextResponse.json({ success: true, route })
  } catch (error) {
    console.error("Failed to create route:", error)
    return NextResponse.json({ error: "Failed to create route" }, { status: 500 })
  }
}
