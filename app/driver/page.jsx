"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bus, MapPin, Users, Clock, CheckCircle, Loader, AlertCircle } from "lucide-react"
import Link from "next/link"
import { apiClient } from "@/lib/api-client"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"







export default function DriverPage() {
  const [schedules, setSchedules] = useState<Schedule[]>([])
  const [routes, setRoutes] = useState<Route[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user?.role !== "driver") {
      router.push("/")
      return
    }

    const loadData = async () => {
      try {
        const [schedulesData, routesData, bookingsData] = await Promise.all([
          apiClient.getSchedules(),
          apiClient.getRoutes(),
          apiClient.getBookings(),
        ])

        // Filter schedules for current driver
        const driverSchedules = schedulesData.filter((s) => s.driverId === user.id)
        setSchedules(driverSchedules)
        setRoutes(routesData)
        setBookings(bookingsData)
      } catch (err) {
        setError("Failed to load driver data")
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [user, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50 flex items-center justify-center">
        <Loader className="w-8 h-8 text-cyan-600 animate-spin" />
      </div>
    )
  }

  const currentSchedule = schedules[0]
  const currentRoute = routes.find((r) => r.id === currentSchedule?.routeId)
  const currentTripBookings = bookings.filter((b) => b.scheduleId === currentSchedule?.id)

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-cyan-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <Bus className="w-8 h-8 text-cyan-600" />
            <h1 className="text-2xl font-bold text-cyan-900">BusHub Driver</h1>
          </Link>
          <div className="text-right">
            <p className="text-sm text-cyan-600">Welcome back</p>
            <p className="font-bold text-cyan-900">{user?.fullName}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Current Trip Status */}
        {currentSchedule && (
          <Card className="p-6 border-cyan-200 bg-gradient-to-r from-cyan-50 to-teal-50 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-cyan-900">Current Trip</h2>
              <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                On Schedule
              </span>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              
                <p className="text-sm text-cyan-600 font-medium mb-1">Route</p>
                <p className="text-lg font-bold text-cyan-900">
                  {currentRoute?.startPoint} → {currentRoute?.endPoint}
                </p>
              </div>
              
                <p className="text-sm text-cyan-600 font-medium mb-1">Departure</p>
                <p className="text-lg font-bold text-cyan-900">{currentSchedule.departureTime}</p>
              </div>
              
                <p className="text-sm text-cyan-600 font-medium mb-1">Bus Number</p>
                <p className="text-lg font-bold text-cyan-900">{currentSchedule.busId}</p>
              </div>
              
                <p className="text-sm text-cyan-600 font-medium mb-1">Passengers</p>
                <p className="text-lg font-bold text-cyan-900">
                  {currentSchedule.totalSeats - currentSchedule.availableSeats}/{currentSchedule.totalSeats}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-cyan-200">
            <Clock className="w-8 h-8 text-cyan-600 mb-3" />
            <p className="text-sm text-cyan-600 font-medium">Trips Today</p>
            <p className="text-3xl font-bold text-cyan-900">{schedules.length}</p>
          </Card>

          <Card className="p-6 border-cyan-200">
            <Users className="w-8 h-8 text-cyan-600 mb-3" />
            <p className="text-sm text-cyan-600 font-medium">Total Passengers</p>
            <p className="text-3xl font-bold text-cyan-900">
              {schedules.reduce((sum, s) => sum + (s.totalSeats - s.availableSeats), 0)}
            </p>
          </Card>

          <Card className="p-6 border-cyan-200">
            <MapPin className="w-8 h-8 text-cyan-600 mb-3" />
            <p className="text-sm text-cyan-600 font-medium">Total Distance</p>
            <p className="text-3xl font-bold text-cyan-900">
              {schedules.reduce((sum, s) => {
                const route = routes.find((r) => r.id === s.routeId)
                return sum + (route?.distance || 0)
              }, 0)}{" "}
              km
            </p>
          </Card>

          <Card className="p-6 border-cyan-200">
            <Bus className="w-8 h-8 text-cyan-600 mb-3" />
            <p className="text-sm text-cyan-600 font-medium">Assigned Bus</p>
            <p className="text-3xl font-bold text-cyan-900">{currentSchedule?.busId || "N/A"}</p>
          </Card>
        </div>

        {/* Today's Schedule */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-cyan-900 mb-4">Today's Schedule</h3>
          <div className="space-y-4">
            {schedules.map((schedule, index) => {
              const route = routes.find((r) => r.id === schedule.routeId)
              return (
                <Card key={schedule.id} className="p-6 border-cyan-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm font-bold">
                          Trip {index + 1}
                        </span>
                        <h4 className="text-lg font-bold text-cyan-900">
                          {route?.startPoint} → {route?.endPoint}
                        </h4>
                      </div>
                      <div className="grid md:grid-cols-5 gap-4 text-sm">
                        <div className="flex items-center gap-2 text-cyan-700">
                          <Clock className="w-4 h-4" />
                          
                            {schedule.departureTime} - {schedule.arrivalTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-cyan-700">
                          <MapPin className="w-4 h-4" />
                          {route?.distance} km</span>
                        </div>
                        <div className="flex items-center gap-2 text-cyan-700">
                          <Users className="w-4 h-4" />
                          {schedule.totalSeats - schedule.availableSeats} passengers</span>
                        </div>
                        <div className="text-cyan-700">
                          <span className="font-medium">{schedule.availableSeats} seats available</span>
                        </div>
                        <div className="text-right">
                          <span className="text-cyan-600 font-medium">₹{schedule.fare} per ticket</span>
                        </div>
                      </div>
                    </div>
                    <Button className="ml-4 bg-cyan-600 hover:bg-cyan-700">View Details</Button>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Route Details */}
        {currentRoute && (
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-cyan-900 mb-4">Route Details</h3>
            <Card className="p-6 border-cyan-200">
              <div className="grid md:grid-cols-2 gap-8">
                
                  <h4 className="font-bold text-cyan-900 mb-4">Route Information</h4>
                  <div className="space-y-3">
                    
                      <p className="text-sm text-cyan-600 font-medium">Route Name</p>
                      <p className="text-cyan-900">{currentRoute.name}</p>
                    </div>
                    
                      <p className="text-sm text-cyan-600 font-medium">Distance</p>
                      <p className="text-cyan-900">{currentRoute.distance} km</p>
                    </div>
                    
                      <p className="text-sm text-cyan-600 font-medium">Estimated Time</p>
                      <p className="text-cyan-900">{currentRoute.estimatedTime} minutes</p>
                    </div>
                  </div>
                </div>
                
                  <h4 className="font-bold text-cyan-900 mb-4">Stops</h4>
                  <div className="space-y-2">
                    {currentRoute.stops.map((stop, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <span className="px-2 py-1 bg-cyan-100 text-cyan-700 rounded text-xs font-bold">
                          {index + 1}
                        </span>
                        <p className="text-cyan-900 pt-1">{stop}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Passenger List */}
        {currentSchedule && (
          
            <h3 className="text-2xl font-bold text-cyan-900 mb-4">Passenger List - Current Trip</h3>
            <Card className="p-6 border-cyan-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  
                    <tr className="border-b-2 border-cyan-200">
                      <th className="text-left py-3 px-4 font-bold text-cyan-900">Seat</th>
                      <th className="text-left py-3 px-4 font-bold text-cyan-900">Passenger Name</th>
                      <th className="text-left py-3 px-4 font-bold text-cyan-900">Email</th>
                      <th className="text-left py-3 px-4 font-bold text-cyan-900">QR Code</th>
                      <th className="text-left py-3 px-4 font-bold text-cyan-900">Status</th>
                    </tr>
                  </thead>
                  
                    {currentTripBookings.length > 0 ? (
                      currentTripBookings.map((booking) => (
                        <tr key={booking.id} className="border-b border-cyan-100 hover:bg-cyan-50">
                          <td className="py-3 px-4 font-bold text-cyan-900">{booking.seatNumber}</td>
                          <td className="py-3 px-4 text-cyan-900">{booking.passengerName}</td>
                          <td className="py-3 px-4 text-cyan-700">{booking.passengerEmail}</td>
                          <td className="py-3 px-4 text-cyan-700 text-sm">{booking.qrCode}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${
                                booking.status === "confirmed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      
                        <td colSpan={5} className="py-3 px-4 text-center text-cyan-700">
                          No bookings for current trip
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
