"use client"

import { BookingSearch } from "@/components/booking-search"
import { Bus } from "lucide-react"
import Link from "next/link"

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b border-teal-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <Bus className="w-8 h-8 text-teal-600" />
            <h1 className="text-2xl font-bold text-teal-900">BusHub</h1>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <BookingSearch />
      </main>
    </div>
  )
}
