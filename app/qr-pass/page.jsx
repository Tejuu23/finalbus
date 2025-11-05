"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bus, QrCode, Download, Plus } from "lucide-react"
import Link from "next/link"

export default function QRPassPage() {
  const [passes, setPasses] = useState([
    {
      id: "1",
      type: "Daily",
      validFrom: "2025-10-29",
      validTo: "2025-10-29",
      trips,
      usedTrips,
      qrCode: "QR-PASS-001",
      status: "active",
    },
    {
      id: "2",
      type: "Weekly",
      validFrom: "2025-10-22",
      validTo: "2025-10-28",
      trips,
      usedTrips,
      qrCode: "QR-PASS-002",
      status: "expired",
    },
  ])

  const generateQRCode = () => {
    const newPass = {
      id: String(passes.length + 1),
      type: "Daily",
      validFrom: new Date().toISOString().split("T")[0],
      validTo: new Date().toISOString().split("T")[0],
      trips,
      usedTrips,
      qrCode: `QR-PASS-${String(passes.length + 1).padStart(3, "0")}`,
      status: "active",
    }
    setPasses([newPass, ...passes])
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-teal-900 mb-4">My QR Passes</h2>
          <Button onClick={generateQRCode} className="bg-teal-600 hover:bg-teal-700 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Generate New Pass
          </Button>
        </div>

        <div className="grid gap-6">
          {passes.map((pass) => (
            <Card key={pass.id} className="p-6 border-teal-200 hover:shadow-lg transition-shadow">
              <div className="grid md:grid-cols-3 gap-6">
                {/* QR Code Section */}
                <div className="flex flex-col items-center justify-center bg-teal-50 rounded-lg p-6 border border-teal-200">
                  <div className="w-32 h-32 bg-white border-2 border-teal-600 rounded-lg flex items-center justify-center mb-4">
                    <QrCode className="w-16 h-16 text-teal-600" />
                  </div>
                  <p className="text-sm font-mono text-teal-700">{pass.qrCode}</p>
                </div>

                {/* Pass Details */}
                <div className="space-y-3">
                  
                    <p className="text-sm text-teal-600 font-medium">Pass Type</p>
                    <p className="text-lg font-bold text-teal-900">{pass.type} Pass</p>
                  </div>
                  
                    <p className="text-sm text-teal-600 font-medium">Valid Period</p>
                    <p className="text-sm text-teal-900">
                      {pass.validFrom} to {pass.validTo}
                    </p>
                  </div>
                  
                    <p className="text-sm text-teal-600 font-medium">Status</p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        pass.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {pass.status.charAt(0).toUpperCase() + pass.status.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Usage Stats */}
                <div className="space-y-3">
                  
                    <p className="text-sm text-teal-600 font-medium">Trips Used</p>
                    <p className="text-lg font-bold text-teal-900">
                      {pass.usedTrips} / {pass.trips}
                    </p>
                  </div>
                  <div className="w-full bg-teal-200 rounded-full h-2">
                    <div
                      className="bg-teal-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${(pass.usedTrips / pass.trips) * 100}%`,
                      }}
                    />
                  </div>
                  <Button
                    variant="outline"
                    className="w-full border-teal-200 text-teal-600 hover:bg-teal-50 flex items-center justify-center gap-2 bg-transparent"
                  >
                    <Download className="w-4 h-4" />
                    Download QR
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
