"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { apiClient } from "@/lib/api-client"
import { MapPin, Calendar, Users, AlertCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"





export function BookingSearch() {
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [results, setResults] = useState<(Schedule & { route?)[]>([])
  const [searched, setSearched] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [routes, setRoutes] = useState<Route[]>([])
  const [schedules, setSchedules] = useState<Schedule[]>([])
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const loadData = async () => {
      try {
        const [routesData, schedulesData] = await Promise.all([apiClient.getRoutes(), apiClient.getSchedules()])
        setRoutes(routesData)
        setSchedules(schedulesData)
      } catch (err) {
        console.error("Failed to load routes and schedules:", err)
      }
    }
    loadData()
  }, [])

  const handleSearch = async () => {
    if (from && to && date) {
      setIsLoading(true)
      setError("")
      try {
        const filteredSchedules = await apiClient.getSchedules({ date })

        const results = filteredSchedules
          .map((schedule) => {
            const route = routes.find((r) => r.id === schedule.routeId)
            return {
              ...schedule,
              route,
            }
          })
          .filter((item) => {
            const route = item.route
            return (
              route &&
              route.startPoint.toLowerCase().includes(from.toLowerCase()) &&
              route.endPoint.toLowerCase().includes(to.toLowerCase())
            )
          })

        setResults(results)
        setSearched(true)
      } catch (err) {
        setError("Failed to search buses. Please try again.")
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleBooking = async (schedule) => {
    if (!user) {
      router.push("/login")
      return
    }

    try {
      const seatNumber = `${String.fromCharCode(65 + Math.floor(Math.random() * 10))}-${String(Math.floor(Math.random() * 50) + 1).padStart(2, "0")}`
      const qrCode = `QR-${schedule.id}-${Date.now()}`

      await apiClient.createBooking({
        scheduleId: schedule.id,
        passengerName: user.fullName,
        passengerEmail: user.email,
        seatNumber,
        bookingDate: new Date().toISOString().split("T")[0],
        status: "confirmed",
        qrCode,
      })

      router.push("/my-bookings")
    } catch (err) {
      setError("Failed to create booking. Please try again.")
      console.error(err)
    }
  }

  const uniqueStartPoints = [...new Set(routes.map((r) => r.startPoint))]
  const uniqueEndPoints = [...new Set(routes.map((r) => r.endPoint))]

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <Card className="p-6 border-teal-200 bg-white">
        <h2 className="text-xl font-bold text-teal-900 mb-4">Search Buses</h2>
        <div className="grid md:grid-cols-5 gap-4">
          
            <label className="block text-sm font-medium text-teal-900 mb-2">From</label>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">Select departure</option>
              {uniqueStartPoints.map((point) => (
                <option key={point} value={point}>
                  {point}
                </option>
              ))}
            </select>
          </div>

          
            <label className="block text-sm font-medium text-teal-900 mb-2">To</label>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">Select destination</option>
              {uniqueEndPoints.map((point) => (
                <option key={point} value={point}>
                  {point}
                </option>
              ))}
            </select>
          </div>

          
            <label className="block text-sm font-medium text-teal-900 mb-2">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          
            <label className="block text-sm font-medium text-teal-900 mb-2">Passengers</label>
            <select
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="w-full px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "Passenger" : "Passengers"}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <Button
              onClick={handleSearch}
              disabled={isLoading}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white disabled:opacity-50"
            >
              {isLoading ? "Searching..." : "Search"}
            </Button>
          </div>
        </div>
      </Card>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {/* Search Results */}
      {searched && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-teal-900">{results.length} buses found</h3>
          {results.length > 0 ? (
            results.map((item) => (
              <Card key={item.id} className="p-6 border-teal-200 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-bold text-teal-900 mb-2">
                      {item.route?.startPoint} → {item.route?.endPoint}
                    </h4>
                    <div className="flex gap-6 text-sm text-teal-700">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {item.departureTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {item.route?.distance} km</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        {item.availableSeats} seats available</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-teal-600 mb-2">₹{item.fare}</p>
                    <Button
                      onClick={() => handleBooking(item)}
                      disabled={item.availableSeats === 0}
                      className="bg-teal-600 hover:bg-teal-700 disabled:opacity-50"
                    >
                      {item.availableSeats === 0 ? "Sold Out" : "Book Now"}
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-6 border-teal-200 text-center">
              <p className="text-teal-700">No buses found for your search criteria</p>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
