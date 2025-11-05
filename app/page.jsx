"use client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Bus, MapPin, Calendar, Users, QrCode, BarChart3, Bell, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NotificationCenter } from "@/components/notification-center"
import { useAuth } from "@/lib/auth-context"

export default function Home() {
  const { user, logout } = useAuth()
  const router = useRouter()

  // If not logged in, show login/signup options
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
        {/* Header */}
        <header className="bg-white border-b border-teal-200">
          <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bus className="w-10 h-10 text-teal-600" />
              
                <h1 className="text-3xl font-bold text-teal-900">BusHub</h1>
                <p className="text-teal-600">Smart Bus Management System</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Link href="/login">
                <Button className="bg-teal-600 hover:bg-teal-700">Login</Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-cyan-600 hover:bg-cyan-700">Sign Up</Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-teal-900 mb-4">Your Journey, Our Priority</h2>
            <p className="text-lg text-teal-700 mb-8">
              Book tickets, track buses in real-time, and manage your travel with ease
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-4 gap-6 mt-16">
            <div className="bg-white p-6 rounded-lg border border-teal-200">
              <Calendar className="w-8 h-8 text-teal-600 mb-3" />
              <h4 className="font-bold text-teal-900 mb-2">Easy Booking</h4>
              <p className="text-sm text-teal-700">Book your tickets in seconds with our intuitive interface</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-teal-200">
              <QrCode className="w-8 h-8 text-teal-600 mb-3" />
              <h4 className="font-bold text-teal-900 mb-2">QR Passes</h4>
              <p className="text-sm text-teal-700">Digital passes for daily travelers with QR code scanning</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-teal-200">
              <MapPin className="w-8 h-8 text-teal-600 mb-3" />
              <h4 className="font-bold text-teal-900 mb-2">Real-time Tracking</h4>
              <p className="text-sm text-teal-700">Track your bus location and arrival time in real-time</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-teal-200">
              <Bell className="w-8 h-8 text-teal-600 mb-3" />
              <h4 className="font-bold text-teal-900 mb-2">Live Notifications</h4>
              <p className="text-sm text-teal-700">Get instant updates on bookings, arrivals, and schedule changes</p>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b border-teal-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bus className="w-8 h-8 text-teal-600" />
            <h1 className="text-2xl font-bold text-teal-900">BusHub</h1>
          </div>
          <div className="flex items-center gap-4">
            <NotificationCenter />
            <div className="flex items-center gap-3 pl-4 border-l border-teal-200">
              <div className="text-right">
                <p className="text-sm font-medium text-teal-900">{user.name}</p>
                <p className="text-xs text-teal-600 capitalize">{user.role}</p>
              </div>
              <button
                onClick={() => {
                  logout()
                  router.push("/login")
                }}
                className="p-2 hover:bg-teal-100 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-teal-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Role-based Navigation */}
      {user.role === "passenger" && <PassengerDashboard />}
      {user.role === "driver" && <DriverDashboard />}
      {user.role === "admin" && <AdminDashboard />}
    </div>
  )
}

function PassengerDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-4 gap-6">
        <Link href="/booking" className="block">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-teal-200 hover:border-teal-400">
            <MapPin className="w-8 h-8 text-teal-600 mb-3" />
            <h3 className="font-bold text-teal-900 mb-2">Book Ticket</h3>
            <p className="text-sm text-teal-700">Search and book your next journey</p>
          </Card>
        </Link>

        <Link href="/my-bookings" className="block">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-teal-200 hover:border-teal-400">
            <Calendar className="w-8 h-8 text-teal-600 mb-3" />
            <h3 className="font-bold text-teal-900 mb-2">My Bookings</h3>
            <p className="text-sm text-teal-700">View and manage your tickets</p>
          </Card>
        </Link>

        <Link href="/qr-pass" className="block">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-teal-200 hover:border-teal-400">
            <QrCode className="w-8 h-8 text-teal-600 mb-3" />
            <h3 className="font-bold text-teal-900 mb-2">QR Pass</h3>
            <p className="text-sm text-teal-700">Generate and manage your QR pass</p>
          </Card>
        </Link>

        <Link href="/tracking" className="block">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-teal-200 hover:border-teal-400">
            <MapPin className="w-8 h-8 text-teal-600 mb-3" />
            <h3 className="font-bold text-teal-900 mb-2">Track Bus</h3>
            <p className="text-sm text-teal-700">Real-time bus location tracking</p>
          </Card>
        </Link>
      </div>
    </div>
  )
}

function DriverDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-6">
        <Link href="/driver" className="block">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-cyan-200 hover:border-cyan-400">
            <Bus className="w-8 h-8 text-cyan-600 mb-3" />
            <h3 className="font-bold text-cyan-900 mb-2">My Route</h3>
            <p className="text-sm text-cyan-700">Route 101: City Center → Airport</p>
          </Card>
        </Link>

        <Card className="p-6 border-cyan-200">
          <Users className="w-8 h-8 text-cyan-600 mb-3" />
          <h3 className="font-bold text-cyan-900 mb-2">Passengers Today</h3>
          <p className="text-sm text-cyan-700 mb-4">45 passengers booked</p>
          <Button className="w-full bg-cyan-600 hover:bg-cyan-700">View List</Button>
        </Card>

        <Card className="p-6 border-cyan-200">
          <Calendar className="w-8 h-8 text-cyan-600 mb-3" />
          <h3 className="font-bold text-cyan-900 mb-2">Schedule</h3>
          <p className="text-sm text-cyan-700 mb-4">5 trips scheduled today</p>
          <Button className="w-full bg-cyan-600 hover:bg-cyan-700">View Schedule</Button>
        </Card>
      </div>
    </div>
  )
}

function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 border-teal-200">
          <Bus className="w-8 h-8 text-teal-600 mb-3" />
          <h3 className="text-sm font-medium text-teal-700">Total Buses</h3>
          <p className="text-3xl font-bold text-teal-900">24</p>
        </Card>

        <Card className="p-6 border-teal-200">
          <MapPin className="w-8 h-8 text-teal-600 mb-3" />
          <h3 className="text-sm font-medium text-teal-700">Active Routes</h3>
          <p className="text-3xl font-bold text-teal-900">12</p>
        </Card>

        <Card className="p-6 border-teal-200">
          <Users className="w-8 h-8 text-teal-600 mb-3" />
          <h3 className="text-sm font-medium text-teal-700">Total Drivers</h3>
          <p className="text-3xl font-bold text-teal-900">18</p>
        </Card>

        <Card className="p-6 border-teal-200">
          <Calendar className="w-8 h-8 text-teal-600 mb-3" />
          <h3 className="text-sm font-medium text-teal-700">Today's Bookings</h3>
          <p className="text-3xl font-bold text-teal-900">342</p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link href="/admin/buses" className="block">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-teal-200 hover:border-teal-400">
            <Bus className="w-8 h-8 text-teal-600 mb-3" />
            <h3 className="font-bold text-teal-900 mb-2">Manage Buses</h3>
            <p className="text-sm text-teal-700">Add, edit, and manage bus fleet</p>
          </Card>
        </Link>

        <Link href="/admin/routes" className="block">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-teal-200 hover:border-teal-400">
            <MapPin className="w-8 h-8 text-teal-600 mb-3" />
            <h3 className="font-bold text-teal-900 mb-2">Manage Routes</h3>
            <p className="text-sm text-teal-700">Create and manage bus routes</p>
          </Card>
        </Link>

        <Link href="/admin/drivers" className="block">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-teal-200 hover:border-teal-400">
            <Users className="w-8 h-8 text-teal-600 mb-3" />
            <h3 className="font-bold text-teal-900 mb-2">Manage Drivers</h3>
            <p className="text-sm text-teal-700">Assign drivers and manage schedules</p>
          </Card>
        </Link>

        <Link href="/admin/maintenance" className="block">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-teal-200 hover:border-teal-400">
            <BarChart3 className="w-8 h-8 text-teal-600 mb-3" />
            <h3 className="font-bold text-teal-900 mb-2">Maintenance Tracking</h3>
            <p className="text-sm text-teal-700">Track vehicle maintenance records</p>
          </Card>
        </Link>
      </div>
    </div>
  )
}
