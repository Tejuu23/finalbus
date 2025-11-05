import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request, { params }: { params: { id) {
  try {
    const route = db.getRouteById(params.id)
    if (!route) {
      return NextResponse.json({ error: "Route not found" }, { status)
    }
    return NextResponse.json(route)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch route" }, { status)
  }
}

export async function PUT(request, { params }: { params: { id) {
  try {
    const body = await request.json()
    const route = db.updateRoute(params.id, body)
    if (!route) {
      return NextResponse.json({ error: "Route not found" }, { status)
    }
    return NextResponse.json(route)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update route" }, { status)
  }
}

export async function DELETE(request, { params }: { params: { id) {
  try {
    db.deleteRoute(params.id)
    return NextResponse.json({ success)
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete route" }, { status)
  }
}
