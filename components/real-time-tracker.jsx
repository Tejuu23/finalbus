"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { MapPin, Clock, Users, AlertCircle } from "lucide-react"



export function RealTimeTracker() {
  const [busLocations, setBusLocations] = useState<BusLocation[]>([
    {
      busId: "1",
      busNumber: "BUS-001",
      latitude: 40.7128,
      longitude: -74.006,
      speed,
      nextStop: "Market Square",
      eta: "5 mins",
      passengers,
      capacity,
    {
      busId: "2",
      busNumber: "BUS-002",
      latitude: 40.758,
      longitude: -73.9855,
      speed,
      nextStop: "Shopping Mall",
      eta: "12 mins",
      passengers,
      capacity)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBusLocations((prev) =>
        prev.map((bus) => ({
          ...bus,
          latitude: bus.latitude + (Math.random() - 0.5) * 0.001,
          longitude: bus.longitude + (Math.random() - 0.5) * 0.001,
          speed: Math.max(20, Math.min(60, bus.speed + (Math.random() - 0.5) * 10)),
          passengers: Math.max(0, Math.min(bus.capacity, bus.passengers + Math.floor((Math.random() - 0.5) * 4))),
        })),
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-teal-900">Real-time Bus Tracking</h3>
      {busLocations.map((bus) => (
        <Card key={bus.busId} className="p-4 border-teal-200 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-3">
            
              <h4 className="font-bold text-teal-900">{bus.busNumber}</h4>
              <p className="text-sm text-teal-700">
                {bus.latitude.toFixed(4)}, {bus.longitude.toFixed(4)}
              </p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Live</span>
          </div>

          <div className="grid grid-cols-4 gap-3 text-sm">
            <div className="flex items-center gap-2 text-teal-700">
              <Clock className="w-4 h-4" />
              
                <p className="text-xs text-teal-600">Speed</p>
                <p className="font-semibold">{bus.speed.toFixed(0)} km/h</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-teal-700">
              <MapPin className="w-4 h-4" />
              
                <p className="text-xs text-teal-600">Next Stop</p>
                <p className="font-semibold text-xs">{bus.nextStop}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-teal-700">
              <AlertCircle className="w-4 h-4" />
              
                <p className="text-xs text-teal-600">ETA</p>
                <p className="font-semibold">{bus.eta}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-teal-700">
              <Users className="w-4 h-4" />
              
                <p className="text-xs text-teal-600">Occupancy</p>
                <p className="font-semibold">
                  {bus.passengers}/{bus.capacity}
                </p>
              </div>
            </div>
          </div>

          {/* Occupancy Bar */}
          <div className="mt-3 w-full bg-teal-200 rounded-full h-2">
            <div
              className="bg-teal-600 h-2 rounded-full transition-all"
              style={{
                width: `${(bus.passengers / bus.capacity) * 100}%`,
              }}
            />
          </div>
        </Card>
      ))}
    </div>
  )
}
