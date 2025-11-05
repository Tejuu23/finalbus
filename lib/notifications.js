export 

export const mockNotifications= [
  {
    id: "1",
    type: "booking",
    title: "Booking Confirmed",
    message: "Your ticket for Route 101 (City Center → Airport) on 2025-10-29 at 08:00 has been confirmed.",
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    read,
    actionUrl: "/my-bookings",
  },
  {
    id: "2",
    type: "bus_arrival",
    title: "Bus Arriving Soon",
    message: "Bus BUS-001 will arrive at your stop in 5 minutes.",
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    read,
    actionUrl: "/booking",
  },
  {
    id: "3",
    type: "schedule_change",
    title: "Schedule Update",
    message: "Route 102 departure time has been changed from 14:00 to 14:15.",
    timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
    read,
    actionUrl: "/booking",
  },
  {
    id: "4",
    type: "maintenance",
    title: "Bus Maintenance",
    message: "Bus BUS-003 is under maintenance. Alternative buses available for Route 103.",
    timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
    read,
  {
    id: "5",
    type: "alert",
    title: "Weather Alert",
    message: "Heavy traffic expected on Route 101 due to weather conditions.",
    timestamp: new Date(Date.now() - 4 * 3600000).toISOString(),
    read]
