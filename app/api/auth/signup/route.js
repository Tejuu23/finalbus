import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(request) {
  try {
    const body = await request.json()
    const { email, password, fullName, role, phone, licenseNumber, employeeId } = body

    // Validate input
    if (!email || !password || !fullName || !role) {
      return NextResponse.json({ error: "Missing required fields" }, { status)
    }

    // Check if user already exists
    const existingUser = db.getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status)
    }

    // Create new user
    const user = db.addUser({
      email,
      password, // In production, hash this!
      fullName,
      role,
      phone: phone || "",
      licenseNumber: licenseNumber || "",
      employeeId: employeeId || "",
      createdAt: new Date().toISOString(),
    })

    // Return user without password
    const { password, ...userWithoutPassword } = user
    return NextResponse.json(userWithoutPassword, { status)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status)
  }
}
