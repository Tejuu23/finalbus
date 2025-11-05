export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export const API_ENDPOINTS = {
  // Auth
  AUTH_SIGNUP: `${API_BASE_URL}/auth/signup`,
  AUTH_LOGIN: `${API_BASE_URL}/auth/login`,
  AUTH_USER: (id) => `${API_BASE_URL}/auth/${id}`,

  // Buses
  BUSES: `${API_BASE_URL}/buses`,
  BUS_BY_ID: (id) => `${API_BASE_URL}/buses/${id}`,

  // Routes
  ROUTES: `${API_BASE_URL}/routes`,
  ROUTE_BY_ID: (id) => `${API_BASE_URL}/routes/${id}`,

  // Schedules
  SCHEDULES: `${API_BASE_URL}/schedules`,
  SCHEDULE_BY_ID: (id) => `${API_BASE_URL}/schedules/${id}`,

  // Bookings
  BOOKINGS: `${API_BASE_URL}/bookings`,
  BOOKING_BY_ID: (id) => `${API_BASE_URL}/bookings/${id}`,

  // Drivers
  DRIVERS: `${API_BASE_URL}/drivers`,
  DRIVER_BY_ID: (id) => `${API_BASE_URL}/drivers/${id}`,

  // Maintenance
  MAINTENANCE: `${API_BASE_URL}/maintenance`,
  MAINTENANCE_BY_ID: (id) => `${API_BASE_URL}/maintenance/${id}`,

  // Health
  HEALTH: `${API_BASE_URL}/health`,
}
