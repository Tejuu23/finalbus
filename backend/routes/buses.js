import express from "express"
import { db } from "../db/database.js"

const router = express.Router()

// Get all buses
router.get("/", (req, res) => {
  try {
    const buses = db.getAllBuses()
    res.json(buses)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get bus by ID
router.get("/:id", (req, res) => {
  try {
    const bus = db.getBusById(req.params.id)
    if (!bus) {
      return res.status(404).json({ error: "Bus not found" })
    }
    res.json(bus)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create bus
router.post("/", (req, res) => {
  try {
    const { busNumber, capacity, model, registrationNumber, status } = req.body

    if (!busNumber || !capacity || !model) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    const bus = db.createBus({
      busNumber,
      capacity,
      model,
      registrationNumber,
      status: status || "active",
    })

    res.status(201).json({ message: "Bus created successfully", bus })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update bus
router.put("/:id", (req, res) => {
  try {
    const bus = db.updateBus(req.params.id, req.body)
    if (!bus) {
      return res.status(404).json({ error: "Bus not found" })
    }
    res.json({ message: "Bus updated successfully", bus })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete bus
router.delete("/:id", (req, res) => {
  try {
    db.deleteBus(req.params.id)
    res.json({ message: "Bus deleted successfully" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
