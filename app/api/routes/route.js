import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const routes = db.getRoutes()
    return NextResponse.json(routes)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch routes" }, { status)
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const route = db.addRoute(body)
    return NextResponse.json(route, { status)
  } catch (error) {
    return NextResponse.json({ error: "Failed to create route" }, { status)
  }
}
