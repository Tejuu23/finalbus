import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const buses = db.getBuses()
    return NextResponse.json(buses)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch buses" }, { status)
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const bus = db.addBus(body)
    return NextResponse.json(bus, { status)
  } catch (error) {
    return NextResponse.json({ error: "Failed to create bus" }, { status)
  }
}
