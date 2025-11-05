import express from "express"
import { db } from "../db/database.js"

const router = express.Router()

// Get all maintenance records
router.get("/", (req, res) => {
  try {
    const { busId } = req.query
    let maintenance = db.getAllMaintenance()

    if (busId) {
      maintenance = maintenance.filter((m) => m.busId === busId)
    }

    res.json(maintenance)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get maintenance by ID
router.get("/:id", (req, res) => {
  try {
    const maintenance = db.getMaintenanceById(req.params.id)
    if (!maintenance) {
      return res.status(404).json({ error: "Maintenance record not found" })
    }
    res.json(maintenance)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create maintenance record
router.post("/", (req, res) => {
  try {
    const { busId, type, description, cost, date, status } = req.body

    if (!busId || !type || !date) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    const maintenance = db.createMaintenance({
      busId,
      type,
      description,
      cost: cost || 0,
      date,
      status: status || "pending",
    })

    res.status(201).json({ message: "Maintenance record created successfully", maintenance })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update maintenance record
router.put("/:id", (req, res) => {
  try {
    const maintenance = db.updateMaintenance(req.params.id, req.body)
    if (!maintenance) {
      return res.status(404).json({ error: "Maintenance record not found" })
    }
    res.json({ message: "Maintenance record updated successfully", maintenance })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
