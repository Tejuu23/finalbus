const API_BASE = "/api"

export const apiClient = {
  // Auth
  async signup(data) {
    const res = await fetch(`${API_BASE}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error(await res.text())
    return res.json()
  },

  async login(email, password) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    if (!res.ok) throw new Error(await res.text())
    return res.json()
  },

  // Buses
  async getBuses() {
    const res = await fetch(`${API_BASE}/buses`)
    if (!res.ok) throw new Error("Failed to fetch buses")
    return res.json()
  },

  async getBusById(id) {
    const res = await fetch(`${API_BASE}/buses/${id}`)
    if (!res.ok) throw new Error("Failed to fetch bus")
    return res.json()
  },

  async createBus(data) {
    const res = await fetch(`${API_BASE}/buses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to create bus")
    return res.json()
  },

  async updateBus(id, data) {
    const res = await fetch(`${API_BASE}/buses/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to update bus")
    return res.json()
  },

  async deleteBus(id) {
    const res = await fetch(`${API_BASE}/buses/${id}`, { method: "DELETE" })
    if (!res.ok) throw new Error("Failed to delete bus")
    return res.json()
  },

  // Routes
  async getRoutes() {
    const res = await fetch(`${API_BASE}/routes`)
    if (!res.ok) throw new Error("Failed to fetch routes")
    return res.json()
  },

  async getRouteById(id) {
    const res = await fetch(`${API_BASE}/routes/${id}`)
    if (!res.ok) throw new Error("Failed to fetch route")
    return res.json()
  },

  async createRoute(data) {
    const res = await fetch(`${API_BASE}/routes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to create route")
    return res.json()
  },

  async updateRoute(id, data) {
    const res = await fetch(`${API_BASE}/routes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to update route")
    return res.json()
  },

  async deleteRoute(id) {
    const res = await fetch(`${API_BASE}/routes/${id}`, { method: "DELETE" })
    if (!res.ok) throw new Error("Failed to delete route")
    return res.json()
  },

  // Schedules
  async getSchedules(filters?: { routeId?: string; date?) {
    const params = new URLSearchParams()
    if (filters?.routeId) params.append("routeId", filters.routeId)
    if (filters?.date) params.append("date", filters.date)
    const res = await fetch(`${API_BASE}/schedules?${params}`)
    if (!res.ok) throw new Error("Failed to fetch schedules")
    return res.json()
  },

  async createSchedule(data) {
    const res = await fetch(`${API_BASE}/schedules`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to create schedule")
    return res.json()
  },

  // Bookings
  async getBookings(email?) {
    const params = new URLSearchParams()
    if (email) params.append("email", email)
    const res = await fetch(`${API_BASE}/bookings?${params}`)
    if (!res.ok) throw new Error("Failed to fetch bookings")
    return res.json()
  },

  async getBookingById(id) {
    const res = await fetch(`${API_BASE}/bookings/${id}`)
    if (!res.ok) throw new Error("Failed to fetch booking")
    return res.json()
  },

  async createBooking(data) {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to create booking")
    return res.json()
  },

  async cancelBooking(id) {
    const res = await fetch(`${API_BASE}/bookings/${id}`, { method: "DELETE" })
    if (!res.ok) throw new Error("Failed to cancel booking")
    return res.json()
  },

  // Drivers
  async getDrivers() {
    const res = await fetch(`${API_BASE}/drivers`)
    if (!res.ok) throw new Error("Failed to fetch drivers")
    return res.json()
  },

  async getDriverById(id) {
    const res = await fetch(`${API_BASE}/drivers/${id}`)
    if (!res.ok) throw new Error("Failed to fetch driver")
    return res.json()
  },

  async createDriver(data) {
    const res = await fetch(`${API_BASE}/drivers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to create driver")
    return res.json()
  },

  async updateDriver(id, data) {
    const res = await fetch(`${API_BASE}/drivers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to update driver")
    return res.json()
  },

  async deleteDriver(id) {
    const res = await fetch(`${API_BASE}/drivers/${id}`, { method: "DELETE" })
    if (!res.ok) throw new Error("Failed to delete driver")
    return res.json()
  },

  // Maintenance
  async getMaintenance(busId?) {
    const params = new URLSearchParams()
    if (busId) params.append("busId", busId)
    const res = await fetch(`${API_BASE}/maintenance?${params}`)
    if (!res.ok) throw new Error("Failed to fetch maintenance records")
    return res.json()
  },

  async createMaintenance(data) {
    const res = await fetch(`${API_BASE}/maintenance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to create maintenance record")
    return res.json()
  },

  async updateMaintenance(id, data) {
    const res = await fetch(`${API_BASE}/maintenance/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to update maintenance record")
    return res.json()
  },
}
