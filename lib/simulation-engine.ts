import type { Driver, Route, Order, KPIData } from "./types"

export interface SimulationInputs {
  availableDrivers: number
  routeStartTime: string // HH:MM format
  maxHoursPerDriver: number
}

export class SimulationEngine {
  // Company rules implementation
  static calculateKPIs(drivers: Driver[], routes: Route[], orders: Order[], inputs: SimulationInputs): KPIData {
    let totalProfit = 0
    let onTimeDeliveries = 0
    let lateDeliveries = 0
    let totalFuelCost = 0
    let trafficSurcharge = 0

    // Process each order
    orders.forEach((order) => {
      const route = routes.find((r) => r.id === order.assignedRouteId)
      if (!route) return

      let orderProfit = order.valueRs

      // Calculate delivery time based on route
      const baseDeliveryTime = route.baseTimeMinutes
      const actualDeliveryTime = this.calculateActualDeliveryTime(route, drivers, inputs)

      // Rule 1: Late Delivery Penalty
      if (actualDeliveryTime > baseDeliveryTime + 10) {
        orderProfit -= 50 // ₹50 penalty
        lateDeliveries++
      } else {
        onTimeDeliveries++

        // Rule 3: High-Value Bonus
        if (order.valueRs > 1000) {
          orderProfit += order.valueRs * 0.1 // 10% bonus
        }
      }

      // Rule 4: Fuel Cost Calculation
      const baseFuelCost = route.distanceKm * 5 // ₹5/km
      let routeTrafficSurcharge = 0

      if (route.trafficLevel === "High") {
        routeTrafficSurcharge = route.distanceKm * 2 // +₹2/km for high traffic
      }

      totalFuelCost += baseFuelCost
      trafficSurcharge += routeTrafficSurcharge

      // Subtract fuel costs from profit
      orderProfit -= baseFuelCost + routeTrafficSurcharge

      totalProfit += orderProfit
    })

    // Rule 6: Efficiency Score
    const totalDeliveries = onTimeDeliveries + lateDeliveries
    const efficiencyScore = totalDeliveries > 0 ? (onTimeDeliveries / totalDeliveries) * 100 : 0

    return {
      totalProfit: Math.round(totalProfit),
      efficiencyScore: Math.round(efficiencyScore * 100) / 100,
      onTimeVsLateDeliveries: {
        onTime: onTimeDeliveries,
        late: lateDeliveries,
      },
      fuelCostBreakdown: {
        baseCost: Math.round(totalFuelCost),
        trafficSurcharge: Math.round(trafficSurcharge),
        total: Math.round(totalFuelCost + trafficSurcharge),
      },
    }
  }

  private static calculateActualDeliveryTime(route: Route, drivers: Driver[], inputs: SimulationInputs): number {
    // Rule 2: Driver Fatigue Rule
    const availableDrivers = drivers.slice(0, inputs.availableDrivers)
    const fatigueMultiplier = availableDrivers.some((d) => d.currentShiftHours > 8) ? 1.3 : 1.0

    return Math.round(route.baseTimeMinutes * fatigueMultiplier)
  }

  // Reallocate orders based on simulation inputs
  static reallocateOrders(orders: Order[], routes: Route[], inputs: SimulationInputs): Order[] {
    // Simple reallocation logic - in production this would be more sophisticated
    const reallocatedOrders = [...orders]

    // Distribute orders across available routes based on driver capacity
    const routesPerDriver = Math.ceil(routes.length / inputs.availableDrivers)

    reallocatedOrders.forEach((order, index) => {
      const routeIndex = index % routes.length
      order.assignedRouteId = routes[routeIndex].id
    })

    return reallocatedOrders
  }
}
