"use client"

import { Bus } from "lucide-react"
import Link from "next/link"
import { RealTimeTracker } from "@/components/real-time-tracker"
import { NotificationCenter } from "@/components/notification-center"

export default function TrackingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b border-teal-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <Bus className="w-8 h-8 text-teal-600" />
            <h1 className="text-2xl font-bold text-teal-900">BusHub</h1>
          </Link>
          <NotificationCenter />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-teal-900 mb-2">Live Bus Tracking</h2>
          <p className="text-teal-700">Monitor all buses in real-time with live location updates</p>
        </div>

        <RealTimeTracker />
      </main>
    </div>
  )
}
