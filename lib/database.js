// Mock database implementation - in production, this would connect to MongoDB/PostgreSQL
class MockDatabase {
  constructor() {
    this.drivers = []
    this.routes = []
    this.orders = []
    this.simulationResults = []
    this.initializeSampleData()
  }

  initializeSampleData() {
    // Sample drivers
    this.drivers = [
      {
        id: "1",
        name: "Rajesh Kumar",
        currentShiftHours: 6,
        past7DayWorkHours: 42,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "2",
        name: "Priya Sharma",
        currentShiftHours: 4,
        past7DayWorkHours: 38,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "3",
        name: "Amit Singh",
        currentShiftHours: 8,
        past7DayWorkHours: 45,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]

    // Sample routes
    this.routes = [
      {
        id: "1",
        routeId: "R001",
        distanceKm: 15,
        trafficLevel: "Medium",
        baseTimeMinutes: 45,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "2",
        routeId: "R002",
        distanceKm: 8,
        trafficLevel: "Low",
        baseTimeMinutes: 25,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "3",
        routeId: "R003",
        distanceKm: 22,
        trafficLevel: "High",
        baseTimeMinutes: 65,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]

    // Sample orders
    this.orders = [
      {
        id: "1",
        orderId: "ORD001",
        valueRs: 1200,
        assignedRouteId: "1",
        deliveryTimestamp: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
        isDelivered: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "2",
        orderId: "ORD002",
        valueRs: 800,
        assignedRouteId: "2",
        deliveryTimestamp: new Date(Date.now() + 1 * 60 * 60 * 1000), // 1 hour from now
        isDelivered: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "3",
        orderId: "ORD003",
        valueRs: 1500,
        assignedRouteId: "3",
        deliveryTimestamp: new Date(Date.now() + 3 * 60 * 60 * 1000), // 3 hours from now
        isDelivered: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
  }

  // Driver CRUD operations
  async getDrivers() {
    return this.drivers
  }

  async getDriverById(id) {
    return this.drivers.find((driver) => driver.id === id) || null
  }

  async createDriver(driver) {
    const newDriver = {
      ...driver,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.drivers.push(newDriver)
    return newDriver
  }

  async updateDriver(id, updates) {
    const index = this.drivers.findIndex((driver) => driver.id === id)
    if (index === -1) return null

    this.drivers[index] = {
      ...this.drivers[index],
      ...updates,
      updatedAt: new Date(),
    }
    return this.drivers[index]
  }

  async deleteDriver(id) {
    const index = this.drivers.findIndex((driver) => driver.id === id)
    if (index === -1) return false

    this.drivers.splice(index, 1)
    return true
  }

  // Route CRUD operations
  async getRoutes() {
    return this.routes
  }

  async getRouteById(id) {
    return this.routes.find((route) => route.id === id) || null
  }

  async createRoute(route) {
    const newRoute = {
      ...route,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.routes.push(newRoute)
    return newRoute
  }

  async updateRoute(id, updates) {
    const index = this.routes.findIndex((route) => route.id === id)
    if (index === -1) return null

    this.routes[index] = {
      ...this.routes[index],
      ...updates,
      updatedAt: new Date(),
    }
    return this.routes[index]
  }

  async deleteRoute(id) {
    const index = this.routes.findIndex((route) => route.id === id)
    if (index === -1) return false

    this.routes.splice(index, 1)
    return true
  }

  // Order CRUD operations
  async getOrders() {
    return this.orders
  }

  async getOrderById(id) {
    return this.orders.find((order) => order.id === id) || null
  }

  async createOrder(order) {
    const newOrder = {
      ...order,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.orders.push(newOrder)
    return newOrder
  }

  async updateOrder(id, updates) {
    const index = this.orders.findIndex((order) => order.id === id)
    if (index === -1) return null

    this.orders[index] = {
      ...this.orders[index],
      ...updates,
      updatedAt: new Date(),
    }
    return this.orders[index]
  }

  async deleteOrder(id) {
    const index = this.orders.findIndex((order) => order.id === id)
    if (index === -1) return false

    this.orders.splice(index, 1)
    return true
  }

  // Simulation results
  async saveSimulationResult(result) {
    const newResult = {
      ...result,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    this.simulationResults.push(newResult)
    return newResult
  }

  async getSimulationResults() {
    return this.simulationResults.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }
}

export const db = new MockDatabase()
