// Sample data seeding script for development
import { db } from "@/lib/database"

async function seedDatabase() {
  console.log("🌱 Seeding database with sample data...")

  try {
    // Additional sample drivers
    await db.createDriver({
      name: "Sarah Johnson",
      currentShiftHours: 5,
      past7DayWorkHours: 35,
      isActive: true,
    })

    await db.createDriver({
      name: "Michael Chen",
      currentShiftHours: 7,
      past7DayWorkHours: 42,
      isActive: true,
    })

    // Additional sample routes
    await db.createRoute({
      routeId: "R004",
      distanceKm: 12,
      trafficLevel: "Medium",
      baseTimeMinutes: 40,
    })

    await db.createRoute({
      routeId: "R005",
      distanceKm: 18,
      trafficLevel: "High",
      baseTimeMinutes: 55,
    })

    // Additional sample orders
    await db.createOrder({
      orderId: "ORD004",
      valueRs: 950,
      assignedRouteId: "1",
      deliveryTimestamp: new Date(Date.now() + 4 * 60 * 60 * 1000),
      isDelivered: false,
    })

    await db.createOrder({
      orderId: "ORD005",
      valueRs: 1800,
      assignedRouteId: "2",
      deliveryTimestamp: new Date(Date.now() + 5 * 60 * 60 * 1000),
      isDelivered: false,
    })

    console.log("✅ Database seeded successfully!")
  } catch (error) {
    console.error("❌ Error seeding database:", error)
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase()
}

export { seedDatabase }
