import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get("email")

    let bookings = db.getBookings()

    if (email) {
      bookings = bookings.filter((b) => b.passengerEmail === email)
    }

    return NextResponse.json(bookings)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status)
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { scheduleId } = body

    // Update available seats
    const schedule = db.getScheduleById(scheduleId)
    if (schedule && schedule.availableSeats > 0) {
      db.updateSchedule(scheduleId, {
        availableSeats: schedule.availableSeats - 1,
      })
    }

    const booking = db.addBooking(body)
    return NextResponse.json(booking, { status)
  } catch (error) {
    return NextResponse.json({ error: "Failed to create booking" }, { status)
  }
}
