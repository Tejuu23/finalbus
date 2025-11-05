import express from "express"
import { db } from "../db/database.js"

const router = express.Router()

// Get all schedules
router.get("/", (req, res) => {
  try {
    const { routeId, busId } = req.query
    let schedules = db.getAllSchedules()

    if (routeId) {
      schedules = schedules.filter((s) => s.routeId === routeId)
    }
    if (busId) {
      schedules = schedules.filter((s) => s.busId === busId)
    }

    res.json(schedules)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get schedule by ID
router.get("/:id", (req, res) => {
  try {
    const schedule = db.getScheduleById(req.params.id)
    if (!schedule) {
      return res.status(404).json({ error: "Schedule not found" })
    }
    res.json(schedule)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create schedule
router.post("/", (req, res) => {
  try {
    const { busId, routeId, departureTime, arrivalTime, date, fare, availableSeats } = req.body

    if (!busId || !routeId || !departureTime || !date) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    const schedule = db.createSchedule({
      busId,
      routeId,
      departureTime,
      arrivalTime,
      date,
      fare: fare || 0,
      availableSeats: availableSeats || 50,
    })

    res.status(201).json({ message: "Schedule created successfully", schedule })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update schedule
router.put("/:id", (req, res) => {
  try {
    const schedule = db.updateSchedule(req.params.id, req.body)
    if (!schedule) {
      return res.status(404).json({ error: "Schedule not found" })
    }
    res.json({ message: "Schedule updated successfully", schedule })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
