import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { fileURLToPath } from "url"
import { dirname } from "path"

// Import routes
import authRoutes from "./routes/auth.js"
import busesRoutes from "./routes/buses.js"
import routesRoutes from "./routes/routes.js"
import schedulesRoutes from "./routes/schedules.js"
import bookingsRoutes from "./routes/bookings.js"
import driversRoutes from "./routes/drivers.js"
import maintenanceRoutes from "./routes/maintenance.js"

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next()
})

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/buses", busesRoutes)
app.use("/api/routes", routesRoutes)
app.use("/api/schedules", schedulesRoutes)
app.use("/api/bookings", bookingsRoutes)
app.use("/api/drivers", driversRoutes)
app.use("/api/maintenance", maintenanceRoutes)

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running", timestamp: new Date().toISOString() })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err)
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
    status: err.status || 500,
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" })
})

app.listen(PORT, () => {
  console.log(`Bus Management System Backend running on http://localhost:${PORT}`)
  console.log(`API Documentation: http://localhost:${PORT}/api/health`)
})
