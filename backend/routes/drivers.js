import express from "express"
import { db } from "../db/database.js"

const router = express.Router()

// Get all drivers
router.get("/", (req, res) => {
  try {
    const drivers = db.getAllDrivers()
    res.json(drivers)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get driver by ID
router.get("/:id", (req, res) => {
  try {
    const driver = db.getDriverById(req.params.id)
    if (!driver) {
      return res.status(404).json({ error: "Driver not found" })
    }
    res.json(driver)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create driver
router.post("/", (req, res) => {
  try {
    const { userId, name, licenseNumber, phone, status } = req.body

    if (!userId || !name || !licenseNumber) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    const driver = db.createDriver({
      userId,
      name,
      licenseNumber,
      phone,
      status: status || "active",
    })

    res.status(201).json({ message: "Driver created successfully", driver })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update driver
router.put("/:id", (req, res) => {
  try {
    const driver = db.updateDriver(req.params.id, req.body)
    if (!driver) {
      return res.status(404).json({ error: "Driver not found" })
    }
    res.json({ message: "Driver updated successfully", driver })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
