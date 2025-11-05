import { API_ENDPOINTS } from "./api-config"

interface ApiResponse {
  data?: T
  error?: string
  message?: string
}

class ApiClient {
  private async request(url, options= {})= await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      })

      const data = await response.json()

      if (!response.ok) {
        return {
          error: data.error || "An error occurred",
        }
      }

      return {
        data,
        message: data.message,
      }
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Network error",
      }
    }
  }

  // Auth
  async signup(userData) {
    return this.request(API_ENDPOINTS.AUTH_SIGNUP, {
      method: "POST",
      body: JSON.stringify(userData),
    })
  }

  async login(email, password) {
    return this.request(API_ENDPOINTS.AUTH_LOGIN, {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  }

  async getUser(id) {
    return this.request(API_ENDPOINTS.AUTH_USER(id))
  }

  // Buses
  async getBuses() {
    return this.request(API_ENDPOINTS.BUSES)
  }

  async getBusById(id) {
    return this.request(API_ENDPOINTS.BUS_BY_ID(id))
  }

  async createBus(busData) {
    return this.request(API_ENDPOINTS.BUSES, {
      method: "POST",
      body: JSON.stringify(busData),
    })
  }

  async updateBus(id, busData) {
    return this.request(API_ENDPOINTS.BUS_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(busData),
    })
  }

  async deleteBus(id) {
    return this.request(API_ENDPOINTS.BUS_BY_ID(id), {
      method: "DELETE",
    })
  }

  // Routes
  async getRoutes() {
    return this.request(API_ENDPOINTS.ROUTES)
  }

  async getRouteById(id) {
    return this.request(API_ENDPOINTS.ROUTE_BY_ID(id))
  }

  async createRoute(routeData) {
    return this.request(API_ENDPOINTS.ROUTES, {
      method: "POST",
      body: JSON.stringify(routeData),
    })
  }

  async updateRoute(id, routeData) {
    return this.request(API_ENDPOINTS.ROUTE_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(routeData),
    })
  }

  async deleteRoute(id) {
    return this.request(API_ENDPOINTS.ROUTE_BY_ID(id), {
      method: "DELETE",
    })
  }

  // Schedules
  async getSchedules(filters?: { routeId?: string; busId?) {
    let url = API_ENDPOINTS.SCHEDULES
    if (filters) {
      const params = new URLSearchParams()
      if (filters.routeId) params.append("routeId", filters.routeId)
      if (filters.busId) params.append("busId", filters.busId)
      if (params.toString()) url += `?${params.toString()}`
    }
    return this.request(url)
  }

  async getScheduleById(id) {
    return this.request(API_ENDPOINTS.SCHEDULE_BY_ID(id))
  }

  async createSchedule(scheduleData) {
    return this.request(API_ENDPOINTS.SCHEDULES, {
      method: "POST",
      body: JSON.stringify(scheduleData),
    })
  }

  async updateSchedule(id, scheduleData) {
    return this.request(API_ENDPOINTS.SCHEDULE_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(scheduleData),
    })
  }

  // Bookings
  async getBookings(userId?) {
    let url = API_ENDPOINTS.BOOKINGS
    if (userId) url += `?userId=${userId}`
    return this.request(url)
  }

  async getBookingById(id) {
    return this.request(API_ENDPOINTS.BOOKING_BY_ID(id))
  }

  async createBooking(bookingData) {
    return this.request(API_ENDPOINTS.BOOKINGS, {
      method: "POST",
      body: JSON.stringify(bookingData),
    })
  }

  async cancelBooking(id) {
    return this.request(API_ENDPOINTS.BOOKING_BY_ID(id), {
      method: "DELETE",
    })
  }

  // Drivers
  async getDrivers() {
    return this.request(API_ENDPOINTS.DRIVERS)
  }

  async getDriverById(id) {
    return this.request(API_ENDPOINTS.DRIVER_BY_ID(id))
  }

  async createDriver(driverData) {
    return this.request(API_ENDPOINTS.DRIVERS, {
      method: "POST",
      body: JSON.stringify(driverData),
    })
  }

  async updateDriver(id, driverData) {
    return this.request(API_ENDPOINTS.DRIVER_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(driverData),
    })
  }

  // Maintenance
  async getMaintenance(busId?) {
    let url = API_ENDPOINTS.MAINTENANCE
    if (busId) url += `?busId=${busId}`
    return this.request(url)
  }

  async getMaintenanceById(id) {
    return this.request(API_ENDPOINTS.MAINTENANCE_BY_ID(id))
  }

  async createMaintenance(maintenanceData) {
    return this.request(API_ENDPOINTS.MAINTENANCE, {
      method: "POST",
      body: JSON.stringify(maintenanceData),
    })
  }

  async updateMaintenance(id, maintenanceData) {
    return this.request(API_ENDPOINTS.MAINTENANCE_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(maintenanceData),
    })
  }

  // Health check
  async checkHealth() {
    return this.request(API_ENDPOINTS.HEALTH)
  }
}

export const apiClient = new ApiClient()
