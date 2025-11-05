export 

export 

export 

export 

export 

export const mockBuses= [
  {
    id: "1",
    number: "BUS-001",
    capacity,
    type: "AC",
    status: "active",
    lastMaintenance: "2025-10-15",
  },
  {
    id: "2",
    number: "BUS-002",
    capacity,
    type: "AC",
    status: "active",
    lastMaintenance: "2025-10-10",
  },
  {
    id: "3",
    number: "BUS-003",
    capacity,
    type: "Non-AC",
    status: "maintenance",
    lastMaintenance: "2025-10-20",
  },
]

export const mockRoutes= [
  {
    id: "1",
    name: "Route 101",
    startPoint: "City Center",
    endPoint: "Airport",
    distance,
    estimatedTime,
    stops: ["Central Station", "Market Square", "Highway Junction", "Airport Terminal"],
  },
  {
    id: "2",
    name: "Route 102",
    startPoint: "Downtown",
    endPoint: "University",
    distance,
    estimatedTime,
    stops: ["Downtown Station", "Shopping Mall", "Hospital", "University Gate"],
  },
  {
    id: "3",
    name: "Route 103",
    startPoint: "Railway Station",
    endPoint: "Bus Terminal",
    distance,
    estimatedTime,
    stops: ["Railway Station", "City Hall", "Bus Terminal"],
  },
]

export const mockSchedules= [
  {
    id: "1",
    routeId: "1",
    busId: "1",
    driverId: "1",
    departureTime: "08:00",
    arrivalTime: "08:45",
    date: "2025-10-29",
    availableSeats,
    totalSeats,
    fare,
  {
    id: "2",
    routeId: "1",
    busId: "2",
    driverId: "2",
    departureTime: "10:00",
    arrivalTime: "10:45",
    date: "2025-10-29",
    availableSeats,
    totalSeats,
    fare,
  {
    id: "3",
    routeId: "2",
    busId: "1",
    driverId: "1",
    departureTime: "14:00",
    arrivalTime: "14:30",
    date: "2025-10-29",
    availableSeats,
    totalSeats,
    fare]

export const mockDrivers= [
  {
    id: "1",
    name: "John Smith",
    licenseNumber: "DL-2024-001",
    phone: "+1-555-0101",
    status: "active",
    assignedBusId: "1",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    licenseNumber: "DL-2024-002",
    phone: "+1-555-0102",
    status: "active",
    assignedBusId: "2",
  },
  {
    id: "3",
    name: "Mike Davis",
    licenseNumber: "DL-2024-003",
    phone: "+1-555-0103",
    status: "inactive",
    assignedBusId: "3",
  },
]
