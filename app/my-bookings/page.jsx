"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bus, Calendar, Ticket, X, AlertCircle, Loader } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { apiClient } from "@/lib/api-client"
import { useRouter } from "next/navigation"



export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    const loadBookings = async () => {
      try {
        const data = await apiClient.getBookings(user.email)
        setBookings(data)
      } catch (err) {
        setError("Failed to load bookings")
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    loadBookings()
  }, [user, router])

  const cancelBooking = async (id) => {
    try {
      await apiClient.cancelBooking(id)
      setBookings(bookings.map((b) => (b.id === id ? { ...b, status: "cancelled" } )))
    } catch (err) {
      setError("Failed to cancel booking")
      console.error(err)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 flex items-center justify-center">
        <Loader className="w-8 h-8 text-teal-600 animate-spin" />
      </div>
    )
  }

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
        <h2 className="text-3xl font-bold text-teal-900 mb-8">My Bookings</h2>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        <div className="grid gap-6">
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <Card key={booking.id} className="p-6 border-teal-200 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-teal-900 mb-3">Booking #{booking.id}</h3>
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-teal-700">
                        <Calendar className="w-4 h-4" />
                        {booking.bookingDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-teal-700">
                        <Ticket className="w-4 h-4" />
                        Seat {booking.seatNumber}</span>
                      </div>
                      <div className="flex items-center gap-2 text-teal-700">
                        <Bus className="w-4 h-4" />
                        QR: {booking.qrCode}</span>
                      </div>
                      <div className="text-right">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === "confirmed"
                              ? "bg-green-100 text-green-700"
                              : booking.status === "completed"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right ml-6">
                    {booking.status === "confirmed" && (
                      <Button
                        onClick={() => cancelBooking(booking.id)}
                        variant="outline"
                        className="border-red-200 text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-6 border-teal-200 text-center">
              <p className="text-teal-700 mb-4">No bookings found</p>
              <Link href="/booking">
                <Button className="bg-teal-600 hover:bg-teal-700">Book a Bus</Button>
              </Link>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
