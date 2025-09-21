import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET() {
  try {
    const orders = await db.getOrders()
    return NextResponse.json({ success: true, orders })
  } catch (error) {
    console.error("Failed to fetch orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { orderId, valueRs, assignedRouteId, deliveryTimestamp, isDelivered } = await request.json()

    if (!orderId || valueRs <= 0 || !assignedRouteId || !deliveryTimestamp) {
      return NextResponse.json({ error: "Invalid order data" }, { status: 400 })
    }

    const order = await db.createOrder({
      orderId,
      valueRs,
      assignedRouteId,
      deliveryTimestamp: new Date(deliveryTimestamp),
      isDelivered: isDelivered || false,
    })

    return NextResponse.json({ success: true, order })
  } catch (error) {
    console.error("Failed to create order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
