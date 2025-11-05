import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request, { params }: { params: { id) {
  try {
    const booking = db.getBookingById(params.id)
    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status)
    }
    return NextResponse.json(booking)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch booking" }, { status)
  }
}

export async function DELETE(request, { params }: { params: { id) {
  try {
    const booking = db.getBookingById(params.id)
    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status)
    }

    // Restore available seats
    const schedule = db.getScheduleById(booking.scheduleId)
    if (schedule) {
      db.updateSchedule(booking.scheduleId, {
        availableSeats: schedule.availableSeats + 1,
      })
    }

    db.cancelBooking(params.id)
    return NextResponse.json({ success)
  } catch (error) {
    return NextResponse.json({ error: "Failed to cancel booking" }, { status)
  }
}
