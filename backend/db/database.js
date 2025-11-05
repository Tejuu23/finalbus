import { v4 as uuidv4 } from "uuid"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const DB_FILE = path.join(__dirname, "data.json")

// Initialize database with default data
const initializeDatabase = () => {
  const defaultData = {
    users: [
      {
        id: "user-1",
        email: "passenger@example.com",
        password: "password123",
        name: "John Passenger",
        role: "passenger",
        phone: "1234567890",
        createdAt: new Date().toISOString(),
      },
      {
        id: "user-2",
        email: "driver@example.com",
        password: "password123",
        name: "Mike Driver",
        role: "driver",
        licenseNumber: "DL123456",
        createdAt: new Date().toISOString(),
      },
      {
        id: "user-3",
        email: "admin@example.com",
        password: "password123",
        name: "Admin User",
        role: "admin",
        employeeId: "EMP001",
        createdAt: new Date().toISOString(),
      },
    ],
    buses: [
      {
        id: "bus-1",
        busNumber: "BUS-001",
        capacity: 50,
        model: "Volvo B11R",
        registrationNumber: "MH-01-AB-1234",
        status: "active",
        createdAt: new Date().toISOString(),
      },
      {
        id: "bus-2",
        busNumber: "BUS-002",
        capacity: 45,
        model: "Scania K360",
        registrationNumber: "MH-01-AB-1235",
        status: "active",
        createdAt: new Date().toISOString(),
      },
    ],
    routes: [
      {
        id: "route-1",
        name: "Mumbai to Pune",
        startCity: "Mumbai",
        endCity: "Pune",
        distance: 150,
        stops: ["Mumbai Central", "Lonavala", "Pune Station"],
        estimatedDuration: 240,
        createdAt: new Date().toISOString(),
      },
      {
        id: "route-2",
        name: "Mumbai to Bangalore",
        startCity: "Mumbai",
        endCity: "Bangalore",
        distance: 850,
        stops: ["Mumbai Central", "Aurangabad", "Hyderabad", "Bangalore"],
        estimatedDuration: 1440,
        createdAt: new Date().toISOString(),
      },
    ],
    schedules: [
      {
        id: "schedule-1",
        busId: "bus-1",
        routeId: "route-1",
        departureTime: "08:00",
        arrivalTime: "12:00",
        date: new Date().toISOString().split("T")[0],
        fare: 500,
        availableSeats: 50,
        createdAt: new Date().toISOString(),
      },
      {
        id: "schedule-2",
        busId: "bus-2",
        routeId: "route-2",
        departureTime: "18:00",
        arrivalTime: "18:00",
        date: new Date().toISOString().split("T")[0],
        fare: 2500,
        availableSeats: 45,
        createdAt: new Date().toISOString(),
      },
    ],
    bookings: [],
    drivers: [
      {
        id: "driver-1",
        userId: "user-2",
        name: "Mike Driver",
        licenseNumber: "DL123456",
        phone: "9876543210",
        status: "active",
        createdAt: new Date().toISOString(),
      },
    ],
    maintenance: [],
    qrPasses: [],
  }

  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2))
  }
}

// Read database
const readDatabase = () => {
  try {
    if (!fs.existsSync(DB_FILE)) {
      initializeDatabase()
    }
    const data = fs.readFileSync(DB_FILE, "utf-8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error reading database:", error)
    return null
  }
}

// Write database
const writeDatabase = (data) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2))
    return true
  } catch (error) {
    console.error("Error writing database:", error)
    return false
  }
}

// Database operations
export const db = {
  // Users
  getAllUsers: () => readDatabase().users,
  getUserById: (id) => readDatabase().users.find((u) => u.id === id),
  getUserByEmail: (email) => readDatabase().users.find((u) => u.email === email),
  createUser: (userData) => {
    const data = readDatabase()
    const newUser = { id: uuidv4(), ...userData, createdAt: new Date().toISOString() }
    data.users.push(newUser)
    writeDatabase(data)
    return newUser
  },

  // Buses
  getAllBuses: () => readDatabase().buses,
  getBusById: (id) => readDatabase().buses.find((b) => b.id === id),
  createBus: (busData) => {
    const data = readDatabase()
    const newBus = { id: uuidv4(), ...busData, createdAt: new Date().toISOString() }
    data.buses.push(newBus)
    writeDatabase(data)
    return newBus
  },
  updateBus: (id, busData) => {
    const data = readDatabase()
    const index = data.buses.findIndex((b) => b.id === id)
    if (index !== -1) {
      data.buses[index] = { ...data.buses[index], ...busData }
      writeDatabase(data)
      return data.buses[index]
    }
    return null
  },
  deleteBus: (id) => {
    const data = readDatabase()
    data.buses = data.buses.filter((b) => b.id !== id)
    writeDatabase(data)
    return true
  },

  // Routes
  getAllRoutes: () => readDatabase().routes,
  getRouteById: (id) => readDatabase().routes.find((r) => r.id === id),
  createRoute: (routeData) => {
    const data = readDatabase()
    const newRoute = { id: uuidv4(), ...routeData, createdAt: new Date().toISOString() }
    data.routes.push(newRoute)
    writeDatabase(data)
    return newRoute
  },
  updateRoute: (id, routeData) => {
    const data = readDatabase()
    const index = data.routes.findIndex((r) => r.id === id)
    if (index !== -1) {
      data.routes[index] = { ...data.routes[index], ...routeData }
      writeDatabase(data)
      return data.routes[index]
    }
    return null
  },
  deleteRoute: (id) => {
    const data = readDatabase()
    data.routes = data.routes.filter((r) => r.id !== id)
    writeDatabase(data)
    return true
  },

  // Schedules
  getAllSchedules: () => readDatabase().schedules,
  getScheduleById: (id) => readDatabase().schedules.find((s) => s.id === id),
  getSchedulesByRoute: (routeId) => readDatabase().schedules.filter((s) => s.routeId === routeId),
  getSchedulesByBus: (busId) => readDatabase().schedules.filter((s) => s.busId === busId),
  createSchedule: (scheduleData) => {
    const data = readDatabase()
    const newSchedule = { id: uuidv4(), ...scheduleData, createdAt: new Date().toISOString() }
    data.schedules.push(newSchedule)
    writeDatabase(data)
    return newSchedule
  },
  updateSchedule: (id, scheduleData) => {
    const data = readDatabase()
    const index = data.schedules.findIndex((s) => s.id === id)
    if (index !== -1) {
      data.schedules[index] = { ...data.schedules[index], ...scheduleData }
      writeDatabase(data)
      return data.schedules[index]
    }
    return null
  },

  // Bookings
  getAllBookings: () => readDatabase().bookings,
  getBookingById: (id) => readDatabase().bookings.find((b) => b.id === id),
  getBookingsByUser: (userId) => readDatabase().bookings.filter((b) => b.userId === userId),
  createBooking: (bookingData) => {
    const data = readDatabase()
    const newBooking = { id: uuidv4(), ...bookingData, createdAt: new Date().toISOString() }
    data.bookings.push(newBooking)
    writeDatabase(data)
    return newBooking
  },
  updateBooking: (id, bookingData) => {
    const data = readDatabase()
    const index = data.bookings.findIndex((b) => b.id === id)
    if (index !== -1) {
      data.bookings[index] = { ...data.bookings[index], ...bookingData }
      writeDatabase(data)
      return data.bookings[index]
    }
    return null
  },
  deleteBooking: (id) => {
    const data = readDatabase()
    data.bookings = data.bookings.filter((b) => b.id !== id)
    writeDatabase(data)
    return true
  },

  // Drivers
  getAllDrivers: () => readDatabase().drivers,
  getDriverById: (id) => readDatabase().drivers.find((d) => d.id === id),
  createDriver: (driverData) => {
    const data = readDatabase()
    const newDriver = { id: uuidv4(), ...driverData, createdAt: new Date().toISOString() }
    data.drivers.push(newDriver)
    writeDatabase(data)
    return newDriver
  },
  updateDriver: (id, driverData) => {
    const data = readDatabase()
    const index = data.drivers.findIndex((d) => d.id === id)
    if (index !== -1) {
      data.drivers[index] = { ...data.drivers[index], ...driverData }
      writeDatabase(data)
      return data.drivers[index]
    }
    return null
  },

  // Maintenance
  getAllMaintenance: () => readDatabase().maintenance,
  getMaintenanceById: (id) => readDatabase().maintenance.find((m) => m.id === id),
  getMaintenanceByBus: (busId) => readDatabase().maintenance.filter((m) => m.busId === busId),
  createMaintenance: (maintenanceData) => {
    const data = readDatabase()
    const newMaintenance = { id: uuidv4(), ...maintenanceData, createdAt: new Date().toISOString() }
    data.maintenance.push(newMaintenance)
    writeDatabase(data)
    return newMaintenance
  },
  updateMaintenance: (id, maintenanceData) => {
    const data = readDatabase()
    const index = data.maintenance.findIndex((m) => m.id === id)
    if (index !== -1) {
      data.maintenance[index] = { ...data.maintenance[index], ...maintenanceData }
      writeDatabase(data)
      return data.maintenance[index]
    }
    return null
  },

  // QR Passes
  getAllQRPasses: () => readDatabase().qrPasses,
  getQRPassById: (id) => readDatabase().qrPasses.find((q) => q.id === id),
  getQRPassesByUser: (userId) => readDatabase().qrPasses.filter((q) => q.userId === userId),
  createQRPass: (passData) => {
    const data = readDatabase()
    const newPass = { id: uuidv4(), ...passData, createdAt: new Date().toISOString() }
    data.qrPasses.push(newPass)
    writeDatabase(data)
    return newPass
  },
  updateQRPass: (id, passData) => {
    const data = readDatabase()
    const index = data.qrPasses.findIndex((q) => q.id === id)
    if (index !== -1) {
      data.qrPasses[index] = { ...data.qrPasses[index], ...passData }
      writeDatabase(data)
      return data.qrPasses[index]
    }
    return null
  },
}

// Initialize database on startup
initializeDatabase()
