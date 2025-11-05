import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request, { params }: { params: { id) {
  try {
    const driver = db.getDriverById(params.id)
    if (!driver) {
      return NextResponse.json({ error: "Driver not found" }, { status)
    }
    return NextResponse.json(driver)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch driver" }, { status)
  }
}

export async function PUT(request, { params }: { params: { id) {
  try {
    const body = await request.json()
    const driver = db.updateDriver(params.id, body)
    if (!driver) {
      return NextResponse.json({ error: "Driver not found" }, { status)
    }
    return NextResponse.json(driver)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update driver" }, { status)
  }
}

export async function DELETE(request, { params }: { params: { id) {
  try {
    db.deleteDriver(params.id)
    return NextResponse.json({ success)
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete driver" }, { status)
  }
}
