import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request, { params }: { params: { id) {
  try {
    const bus = db.getBusById(params.id)
    if (!bus) {
      return NextResponse.json({ error: "Bus not found" }, { status)
    }
    return NextResponse.json(bus)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch bus" }, { status)
  }
}

export async function PUT(request, { params }: { params: { id) {
  try {
    const body = await request.json()
    const bus = db.updateBus(params.id, body)
    if (!bus) {
      return NextResponse.json({ error: "Bus not found" }, { status)
    }
    return NextResponse.json(bus)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update bus" }, { status)
  }
}

export async function DELETE(request, { params }: { params: { id) {
  try {
    db.deleteBus(params.id)
    return NextResponse.json({ success)
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete bus" }, { status)
  }
}
