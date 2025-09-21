import { SimulationEngine } from "@/lib/simulation-engine"
import type { Driver, Route, Order } from "@/lib/types"

describe("SimulationEngine", () => {
  const mockDrivers: Driver[] = [
    {
      id: "1",
      name: "Test Driver 1",
      currentShiftHours: 6,
      past7DayWorkHours: 40,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "2",
      name: "Test Driver 2",
      currentShiftHours: 9,
      past7DayWorkHours: 50,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  const mockRoutes: Route[] = [
    {
      id: "1",
      routeId: "R001",
      distanceKm: 10,
      trafficLevel: "Low",
      baseTimeMinutes: 30,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "2",
      routeId: "R002",
      distanceKm: 15,
      trafficLevel: "High",
      baseTimeMinutes: 45,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  const mockOrders: Order[] = [
    {
      id: "1",
      orderId: "ORD001",
      valueRs: 1200,
      assignedRouteId: "1",
      deliveryTimestamp: new Date(),
      isDelivered: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "2",
      orderId: "ORD002",
      valueRs: 800,
      assignedRouteId: "2",
      deliveryTimestamp: new Date(),
      isDelivered: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  const mockInputs = {
    availableDrivers: 2,
    routeStartTime: "09:00",
    maxHoursPerDriver: 8,
  }

  test("should calculate KPIs correctly", () => {
    const result = SimulationEngine.calculateKPIs(mockDrivers, mockRoutes, mockOrders, mockInputs)

    expect(result).toHaveProperty("totalProfit")
    expect(result).toHaveProperty("efficiencyScore")
    expect(result).toHaveProperty("onTimeVsLateDeliveries")
    expect(result).toHaveProperty("fuelCostBreakdown")
    expect(typeof result.totalProfit).toBe("number")
    expect(typeof result.efficiencyScore).toBe("number")
  })

  test("should apply high-value bonus for orders > ₹1000", () => {
    const highValueOrder: Order = {
      ...mockOrders[0],
      valueRs: 1500,
    }

    const result = SimulationEngine.calculateKPIs(mockDrivers, mockRoutes, [highValueOrder], mockInputs)

    // High value order should get bonus if delivered on time
    expect(result.totalProfit).toBeGreaterThan(0)
  })

  test("should calculate fuel costs correctly", () => {
    const result = SimulationEngine.calculateKPIs(mockDrivers, mockRoutes, mockOrders, mockInputs)

    expect(result.fuelCostBreakdown.baseCost).toBeGreaterThan(0)
    expect(result.fuelCostBreakdown.total).toBeGreaterThan(0)
    // High traffic route should have surcharge
    expect(result.fuelCostBreakdown.trafficSurcharge).toBeGreaterThan(0)
  })

  test("should reallocate orders correctly", () => {
    const reallocated = SimulationEngine.reallocateOrders(mockOrders, mockRoutes, mockInputs)

    expect(reallocated).toHaveLength(mockOrders.length)
    expect(reallocated[0]).toHaveProperty("assignedRouteId")
  })

  test("should handle empty data gracefully", () => {
    const result = SimulationEngine.calculateKPIs([], [], [], mockInputs)

    expect(result.totalProfit).toBe(0)
    expect(result.efficiencyScore).toBe(0)
    expect(result.onTimeVsLateDeliveries.onTime).toBe(0)
    expect(result.onTimeVsLateDeliveries.late).toBe(0)
  })
})
