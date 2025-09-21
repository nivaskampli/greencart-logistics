export interface Driver {
  id: string
  name: string
  currentShiftHours: number
  past7DayWorkHours: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Route {
  id: string
  routeId: string
  distanceKm: number
  trafficLevel: "Low" | "Medium" | "High"
  baseTimeMinutes: number
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  orderId: string
  valueRs: number
  assignedRouteId: string
  deliveryTimestamp: Date
  actualDeliveryTime?: Date
  isDelivered: boolean
  createdAt: Date
  updatedAt: Date
}

export interface SimulationResult {
  id: string
  totalProfit: number
  efficiencyScore: number
  onTimeDeliveries: number
  lateDeliveries: number
  totalDeliveries: number
  fuelCostBreakdown: {
    baseCost: number
    trafficSurcharge: number
    totalFuelCost: number
  }
  simulationInputs: {
    availableDrivers: number
    routeStartTime: string
    maxHoursPerDriver: number
  }
  createdAt: Date
}

export interface KPIData {
  totalProfit: number
  efficiencyScore: number
  onTimeVsLateDeliveries: {
    onTime: number
    late: number
  }
  fuelCostBreakdown: {
    baseCost: number
    trafficSurcharge: number
    total: number
  }
}
