"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MapPin, Plus, Edit2, Trash2, AlertCircle, Loader } from "lucide-react"
import Link from "next/link"
import { apiClient } from "@/lib/api-client"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"



export default function AdminRoutesPage() {
  const [routes, setRoutes] = useState<RouteData[]>([])
  const [showForm, setShowForm] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    startPoint: "",
    endPoint: "",
    distance: "",
    estimatedTime: "",
  })
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user?.role !== "admin") {
      router.push("/")
      return
    }

    const loadRoutes = async () => {
      try {
        const data = await apiClient.getRoutes()
        setRoutes(data)
      } catch (err) {
        setError("Failed to load routes")
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    loadRoutes()
  }, [user, router])

  const addRoute = async () => {
    if (formData.name && formData.startPoint && formData.endPoint && formData.distance && formData.estimatedTime) {
      try {
        const newRoute = await apiClient.createRoute({
          name: formData.name,
          startPoint: formData.startPoint,
          endPoint: formData.endPoint,
          distance: Number.parseInt(formData.distance),
          estimatedTime: Number.parseInt(formData.estimatedTime),
          stops: [formData.startPoint, formData.endPoint],
        })
        setRoutes([...routes, newRoute])
        setFormData({
          name: "",
          startPoint: "",
          endPoint: "",
          distance: "",
          estimatedTime: "",
        })
        setShowForm(false)
      } catch (err) {
        setError("Failed to add route")
        console.error(err)
      }
    }
  }

  const deleteRoute = async (id) => {
    try {
      await apiClient.deleteRoute(id)
      setRoutes(routes.filter((r) => r.id !== id))
    } catch (err) {
      setError("Failed to delete route")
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
            <MapPin className="w-8 h-8 text-teal-600" />
            <h1 className="text-2xl font-bold text-teal-900">BusHub Admin</h1>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-teal-900">Manage Routes</h2>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-teal-600 hover:bg-teal-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Route
          </Button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Add Route Form */}
        {showForm && (
          <Card className="p-6 border-teal-200 mb-8">
            <h3 className="text-lg font-bold text-teal-900 mb-4">Add New Route</h3>
            <div className="grid md:grid-cols-5 gap-4">
              <input
                type="text"
                placeholder="Route Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="text"
                placeholder="Start Point"
                value={formData.startPoint}
                onChange={(e) => setFormData({ ...formData, startPoint: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="text"
                placeholder="End Point"
                value={formData.endPoint}
                onChange={(e) => setFormData({ ...formData, endPoint: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="number"
                placeholder="Distance (km)"
                value={formData.distance}
                onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Time (min)"
                  value={formData.estimatedTime}
                  onChange={(e) => setFormData({ ...formData, estimatedTime: e.target.value })}
                  className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 flex-1"
                />
                <Button onClick={addRoute} className="bg-teal-600 hover:bg-teal-700">
                  Add
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Routes Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {routes.map((route) => (
            <Card key={route.id} className="p-6 border-teal-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                
                  <h3 className="text-lg font-bold text-teal-900 mb-2">{route.name}</h3>
                  <p className="text-teal-700 font-medium">
                    {route.startPoint} → {route.endPoint}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-teal-200 text-teal-600 hover:bg-teal-50 bg-transparent"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => deleteRoute(route.id)}
                    variant="outline"
                    size="sm"
                    className="border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-teal-700">
                  <MapPin className="w-4 h-4" />
                  {route.distance} km</span>
                </div>
                <div className="text-sm text-teal-700">
                  <span className="font-medium">Estimated Time:</span> {route.estimatedTime} minutes
                </div>
              </div>

              <div className="border-t border-teal-200 pt-4">
                <p className="text-sm font-medium text-teal-900 mb-2">Stops:</p>
                <div className="space-y-1">
                  {route.stops.map((stop, index) => (
                    <p key={index} className="text-sm text-teal-700">
                      {index + 1}. {stop}
                    </p>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
