"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Wrench, Plus, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"
import { mockBuses } from "@/lib/mock-data"

export default function AdminMaintenancePage() {
  const [maintenance, setMaintenance] = useState([
    {
      id: "1",
      busId: "1",
      type: "Regular Service",
      date: "2025-10-15",
      cost,
      status: "completed",
      notes: "Oil change, filter replacement",
    },
    {
      id: "2",
      busId: "2",
      type: "Tire Replacement",
      date: "2025-10-20",
      cost,
      status: "completed",
      notes: "All 6 tires replaced",
    },
    {
      id: "3",
      busId: "3",
      type: "Engine Repair",
      date: "2025-10-25",
      cost,
      status: "in-progress",
      notes: "Engine overheating issue",
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    busId: "",
    type: "",
    cost: "",
    notes: "",
  })

  const addMaintenance = () => {
    if (formData.busId && formData.type && formData.cost) {
      setMaintenance([
        ...maintenance,
        {
          id: String(maintenance.length + 1),
          busId: formData.busId,
          type: formData.type,
          date: new Date().toISOString().split("T")[0],
          cost: Number.parseInt(formData.cost),
          status: "pending",
          notes: formData.notes,
        },
      ])
      setFormData({
        busId: "",
        type: "",
        cost: "",
        notes: "",
      })
      setShowForm(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b border-teal-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <Wrench className="w-8 h-8 text-teal-600" />
            <h1 className="text-2xl font-bold text-teal-900">BusHub Admin</h1>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-teal-900">Maintenance Tracking</h2>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-teal-600 hover:bg-teal-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Maintenance Record
          </Button>
        </div>

        {/* Add Maintenance Form */}
        {showForm && (
          <Card className="p-6 border-teal-200 mb-8">
            <h3 className="text-lg font-bold text-teal-900 mb-4">Add Maintenance Record</h3>
            <div className="grid md:grid-cols-5 gap-4">
              <select
                value={formData.busId}
                onChange={(e) => setFormData({ ...formData, busId: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="">Select Bus</option>
                {mockBuses.map((bus) => (
                  <option key={bus.id} value={bus.id}>
                    {bus.number}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Maintenance Type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="number"
                placeholder="Cost"
                value={formData.cost}
                onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="text"
                placeholder="Notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="px-3 py-2 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <Button onClick={addMaintenance} className="bg-teal-600 hover:bg-teal-700">
                Add
              </Button>
            </div>
          </Card>
        )}

        {/* Maintenance Records */}
        <div className="space-y-4">
          {maintenance.map((record) => {
            const bus = mockBuses.find((b) => b.id === record.busId)
            return (
              <Card key={record.id} className="p-6 border-teal-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-bold text-teal-900">{record.type}</h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                          record.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : record.status === "in-progress"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {record.status === "completed" && <CheckCircle className="w-3 h-3" />}
                        {record.status === "in-progress" && <AlertCircle className="w-3 h-3" />}
                        {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                      </span>
                    </div>
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
                      
                        <p className="text-teal-600 font-medium">Bus</p>
                        <p className="text-teal-900">{bus?.number}</p>
                      </div>
                      
                        <p className="text-teal-600 font-medium">Date</p>
                        <p className="text-teal-900">{record.date}</p>
                      </div>
                      
                        <p className="text-teal-600 font-medium">Cost</p>
                        <p className="text-teal-900 font-bold">₹{record.cost}</p>
                      </div>
                      
                        <p className="text-teal-600 font-medium">Notes</p>
                        <p className="text-teal-900">{record.notes}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}
