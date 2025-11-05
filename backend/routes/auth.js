import express from "express"
import { db } from "../db/database.js"

const router = express.Router()

// Sign up
router.post("/signup", (req, res) => {
  try {
    const { email, password, name, role, phone, licenseNumber, employeeId } = req.body

    // Validate required fields
    if (!email || !password || !name || !role) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    // Check if user already exists
    if (db.getUserByEmail(email)) {
      return res.status(409).json({ error: "User already exists" })
    }

    // Create user
    const userData = { email, password, name, role }
    if (role === "driver") userData.licenseNumber = licenseNumber
    if (role === "admin") userData.employeeId = employeeId
    if (phone) userData.phone = phone

    const user = db.createUser(userData)
    res.status(201).json({ message: "User created successfully", user })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Login
router.post("/login", (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" })
    }

    const user = db.getUserByEmail(email)
    if (!user || user.password !== password) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    res.json({ message: "Login successful", user })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get user by ID
router.get("/:id", (req, res) => {
  try {
    const user = db.getUserById(req.params.id)
    if (!user) {
      return res.status(404).json({ error: "User not found" })
    }
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
