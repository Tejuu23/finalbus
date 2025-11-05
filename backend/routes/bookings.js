import express from "express"
import { db } from "../db/database.js"

const router = express.Router()

// Get all bookings
router.get("/", (req, res) => {
  try {
    const { userId } = req.query
    let bookings = db.getAllBookings()

    if (userId) {
      bookings = bookings.filter((b) => b.userId === userId)
    }

    res.json(bookings)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get booking by ID
router.get("/:id", (req, res) => {
  try {
    const booking = db.getBookingById(req.params.id)
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" })
    }
    res.json(booking)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create booking
router.post("/", (req, res) => {
  try {
    const { userId, scheduleId, seats, totalPrice, passengerName, passengerPhone } = req.body

    if (!userId || !scheduleId || !seats || !totalPrice) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    // Check seat availability
    const schedule = db.getScheduleById(scheduleId)
    if (!schedule || schedule.availableSeats < seats) {
      return res.status(400).json({ error: "Not enough seats available" })
    }

    // Create booking
    const booking = db.createBooking({
      userId,
      scheduleId,
      seats,
      totalPrice,
      passengerName,
      passengerPhone,
      status: "confirmed",
      bookingDate: new Date().toISOString(),
    })

    // Update available seats
    db.updateSchedule(scheduleId, {
      availableSeats: schedule.availableSeats - seats,
    })

    res.status(201).json({ message: "Booking created successfully", booking })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Cancel booking
router.delete("/:id", (req, res) => {
  try {
    const booking = db.getBookingById(req.params.id)
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" })
    }

    // Restore available seats
    const schedule = db.getScheduleById(booking.scheduleId)
    if (schedule) {
      db.updateSchedule(booking.scheduleId, {
        availableSeats: schedule.availableSeats + booking.seats,
      })
    }

    db.deleteBooking(req.params.id)
    res.json({ message: "Booking cancelled successfully" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
