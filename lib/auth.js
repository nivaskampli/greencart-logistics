import bcrypt from "bcryptjs"

// Mock user database - in production, this would be in the main database
class AuthDatabase {
  constructor() {
    this.users = []
    this.initializeDefaultUsers()
  }

  async initializeDefaultUsers() {
    // Create default manager account
    const hashedPassword = await bcrypt.hash("manager123", 10)
    this.users.push({
      id: "1",
      email: "manager@greencart.com",
      password: hashedPassword,
      name: "Operations Manager",
      role: "manager",
      createdAt: new Date(),
    })

    // Create default admin account
    const adminPassword = await bcrypt.hash("admin123", 10)
    this.users.push({
      id: "2",
      email: "admin@greencart.com",
      password: adminPassword,
      name: "System Administrator",
      role: "admin",
      createdAt: new Date(),
    })
  }

  async findUserByEmail(email) {
    return this.users.find((user) => user.email === email) || null
  }

  async createUser(userData) {
    const newUser = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    this.users.push(newUser)
    return newUser
  }
}

export const authDb = new AuthDatabase()

// Session management (in production, use Redis or database)
const sessions = new Map()

export class AuthService {
  static async login(email, password) {
    try {
      const user = await authDb.findUserByEmail(email)
      if (!user) {
        return { success: false, error: "Invalid email or password" }
      }

      const isValidPassword = await bcrypt.compare(password, user.password)
      if (!isValidPassword) {
        return { success: false, error: "Invalid email or password" }
      }

      // Create session
      const sessionId = this.generateSessionId()
      const session = {
        userId: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      }

      sessions.set(sessionId, session)

      return { success: true, session: { ...session, userId: sessionId } }
    } catch (error) {
      return { success: false, error: "Login failed" }
    }
  }

  static async validateSession(sessionId) {
    const session = sessions.get(sessionId)
    if (!session) return null

    if (session.expiresAt < new Date()) {
      sessions.delete(sessionId)
      return null
    }

    return session
  }

  static async logout(sessionId) {
    sessions.delete(sessionId)
  }

  static generateSessionId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36)
  }

  static async hashPassword(password) {
    return bcrypt.hash(password, 10)
  }
}
