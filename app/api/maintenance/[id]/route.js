import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function PUT(request, { params }: { params: { id) {
  try {
    const body = await request.json()
    const maintenance = db.updateMaintenance(params.id, body)
    if (!maintenance) {
      return NextResponse.json({ error: "Maintenance record not found" }, { status)
    }
    return NextResponse.json(maintenance)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update maintenance record" }, { status)
  }
}
