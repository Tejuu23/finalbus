"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Users, Plus, Edit2, Trash2, Phone } from "lucide-react"
import Link from "next/link"
import { mockDrivers, mockBuses } from "@/lib/mock-data"

export default function AdminDriversPage() {
  const [drivers, setDrivers] = useState(mockDrivers)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    licenseNumber: "",
    phone: "",
    assignedBusId: "",
  })

  const addDriver = () => {
    if (formData.name && formData.licenseNumber && formData.phone) {
      setDrivers([
        ...drivers,
        {
          id: String(drivers.length + 1),
          name: formData.name,
          licenseNumber: formData.licenseNumber,
          phone: formData.phone,
          status: "active",
          assignedBusId: formData.assignedBusId || "1",
        },
      ])
      setFormData({
        name: "",
        licenseNumber: "",
        phone: "",
        assignedBusId: "",
      })
      setShowForm(false)
    }
  }

  const deleteDriver = (id) => {
    setDrivers(drivers.filter((d) => d.id !== id))
  }

  const toggleStatus = (id) => {
    setDrivers(drivers.map((d) => (d.id === id ? { ...d, status: d.status === "active" ? "inactive" : "active" } )))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b border-teal-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <Users className="w-8 h-8 text-teal-600" />
            <h1 className="text-2xl font-bold text-teal-900">BusHub Admin</h1>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-teal-900">Manage Drivers</h2>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-teal-600 hover:bg-teal-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Driver
          </Button>
        </div>

        {/* Add Driver Form */}
        {showForm && (
          <Card className="p-6 border-teal-200 mb-8">
            <h3 className="text-lg font-bold text-teal-900 mb-4">Add New Driver</h3>
            <div className="grid md:grid-cols-5 gap-4">
              <input
                type="text"
                placeholder="Driver Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="text"
                placeholder="License Number"
                value={formData.licenseNumber}
                onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={formData.assignedBusId}
                onChange={(e) => setFormData({ ...formData, assignedBusId: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="">Select Bus</option>
                {mockBuses.map((bus) => (
                  <option key={bus.id} value={bus.id}>
                    {bus.number}
                  </option>
                ))}
              </select>
              <Button onClick={addDriver} className="bg-teal-600 hover:bg-teal-700">
                Add Driver
              </Button>
            </div>
          </Card>
        )}

        {/* Drivers Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {drivers.map((driver) => {
            const assignedBus = mockBuses.find((b) => b.id === driver.assignedBusId)
            return (
              <Card key={driver.id} className="p-6 border-teal-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  
                    <h3 className="text-lg font-bold text-teal-900 mb-1">{driver.name}</h3>
                    <p className="text-sm text-teal-700 font-mono">{driver.licenseNumber}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      driver.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {driver.status.charAt(0).toUpperCase() + driver.status.slice(1)}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-teal-700">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">{driver.phone}</span>
                  </div>
                  <div className="text-sm text-teal-700">
                    <span className="font-medium">Assigned Bus:</span> {assignedBus?.number || "None"}
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-teal-200">
                  <Button
                    onClick={() => toggleStatus(driver.id)}
                    variant="outline"
                    className="flex-1 border-teal-200 text-teal-600 hover:bg-teal-50 bg-transparent"
                  >
                    {driver.status === "active" ? "Deactivate" : "Activate"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-teal-200 text-teal-600 hover:bg-teal-50 bg-transparent"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => deleteDriver(driver.id)}
                    variant="outline"
                    size="sm"
                    className="border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}
