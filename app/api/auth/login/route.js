import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(request) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status)
    }

    const user = db.getUserByEmail(email)
    if (!user || user.password !== password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status)
    }

    const { password, ...userWithoutPassword } = user
    return NextResponse.json(userWithoutPassword, { status)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status)
  }
}
