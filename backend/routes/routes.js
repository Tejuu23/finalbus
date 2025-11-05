import express from "express"
import { db } from "../db/database.js"

const router = express.Router()

// Get all routes
router.get("/", (req, res) => {
  try {
    const routes = db.getAllRoutes()
    res.json(routes)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get route by ID
router.get("/:id", (req, res) => {
  try {
    const route = db.getRouteById(req.params.id)
    if (!route) {
      return res.status(404).json({ error: "Route not found" })
    }
    res.json(route)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create route
router.post("/", (req, res) => {
  try {
    const { name, startCity, endCity, distance, stops, estimatedDuration } = req.body

    if (!name || !startCity || !endCity || !distance) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    const route = db.createRoute({
      name,
      startCity,
      endCity,
      distance,
      stops: stops || [],
      estimatedDuration: estimatedDuration || 0,
    })

    res.status(201).json({ message: "Route created successfully", route })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update route
router.put("/:id", (req, res) => {
  try {
    const route = db.updateRoute(req.params.id, req.body)
    if (!route) {
      return res.status(404).json({ error: "Route not found" })
    }
    res.json({ message: "Route updated successfully", route })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete route
router.delete("/:id", (req, res) => {
  try {
    db.deleteRoute(req.params.id)
    res.json({ message: "Route deleted successfully" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
