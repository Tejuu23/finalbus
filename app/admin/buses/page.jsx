"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bus, Plus, Edit2, Trash2, AlertCircle, Loader } from "lucide-react"
import Link from "next/link"
import { apiClient } from "@/lib/api-client"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"



export default function AdminBusesPage() {
  const [buses, setBuses] = useState<BusData[]>([])
  const [showForm, setShowForm] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    number: "",
    capacity: "",
    type: "AC" as const,
  })
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user?.role !== "admin") {
      router.push("/")
      return
    }

    const loadBuses = async () => {
      try {
        const data = await apiClient.getBuses()
        setBuses(data)
      } catch (err) {
        setError("Failed to load buses")
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    loadBuses()
  }, [user, router])

  const addBus = async () => {
    if (formData.number && formData.capacity) {
      try {
        const newBus = await apiClient.createBus({
          number: formData.number,
          capacity: Number.parseInt(formData.capacity),
          type: formData.type,
          status: "active",
          lastMaintenance: new Date().toISOString().split("T")[0],
        })
        setBuses([...buses, newBus])
        setFormData({ number: "", capacity: "", type: "AC" })
        setShowForm(false)
      } catch (err) {
        setError("Failed to add bus")
        console.error(err)
      }
    }
  }

  const deleteBus = async (id) => {
    try {
      await apiClient.deleteBus(id)
      setBuses(buses.filter((b) => b.id !== id))
    } catch (err) {
      setError("Failed to delete bus")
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
            <h1 className="text-2xl font-bold text-teal-900">BusHub Admin</h1>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-teal-900">Manage Buses</h2>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-teal-600 hover:bg-teal-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Bus
          </Button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Add Bus Form */}
        {showForm && (
          <Card className="p-6 border-teal-200 mb-8">
            <h3 className="text-lg font-bold text-teal-900 mb-4">Add New Bus</h3>
            <div className="grid md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Bus Number"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="number"
                placeholder="Capacity"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value as "AC" | "Non-AC",
                  })
                }
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="AC">AC</option>
                <option value="Non-AC">Non-AC</option>
              </select>
              <Button onClick={addBus} className="bg-teal-600 hover:bg-teal-700">
                Add Bus
              </Button>
            </div>
          </Card>
        )}

        {/* Buses Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            
              <tr className="border-b-2 border-teal-200">
                <th className="text-left py-3 px-4 font-bold text-teal-900">Bus Number</th>
                <th className="text-left py-3 px-4 font-bold text-teal-900">Capacity</th>
                <th className="text-left py-3 px-4 font-bold text-teal-900">Type</th>
                <th className="text-left py-3 px-4 font-bold text-teal-900">Status</th>
                <th className="text-left py-3 px-4 font-bold text-teal-900">Last Maintenance</th>
                <th className="text-left py-3 px-4 font-bold text-teal-900">Actions</th>
              </tr>
            </thead>
            
              {buses.map((bus) => (
                <tr key={bus.id} className="border-b border-teal-100 hover:bg-teal-50">
                  <td className="py-3 px-4 text-teal-900 font-medium">{bus.number}</td>
                  <td className="py-3 px-4 text-teal-700">{bus.capacity}</td>
                  <td className="py-3 px-4 text-teal-700">{bus.type}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        bus.status === "active"
                          ? "bg-green-100 text-green-700"
                          : bus.status === "maintenance"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {bus.status.charAt(0).toUpperCase() + bus.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-teal-700">{bus.lastMaintenance}</td>
                  <td className="py-3 px-4 flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-teal-200 text-teal-600 hover:bg-teal-50 bg-transparent"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => deleteBus(bus.id)}
                      variant="outline"
                      size="sm"
                      className="border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
