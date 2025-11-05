import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const drivers = db.getDrivers()
    return NextResponse.json(drivers)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch drivers" }, { status)
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const driver = db.addDriver(body)
    return NextResponse.json(driver, { status)
  } catch (error) {
    return NextResponse.json({ error: "Failed to create driver" }, { status)
  }
}
