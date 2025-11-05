# Bus Management System - Backend API

A Node.js/Express backend server for the Bus Management System. This backend provides RESTful APIs for managing buses, routes, schedules, bookings, drivers, and maintenance records.

## Features

- User authentication (Passenger, Driver, Admin)
- Bus management
- Route management
- Schedule management
- Booking system with seat management
- Driver management
- Maintenance tracking
- QR pass management
- JSON-based data persistence

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. Extract the backend folder
2. Navigate to the backend directory:
   \`\`\`bash
   cd backend
   \`\`\`

3. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

## Running the Server

### Development Mode (with auto-reload)
\`\`\`bash
npm run dev
\`\`\`

### Production Mode
\`\`\`bash
npm start
\`\`\`

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/:id` - Get user by ID

### Buses
- `GET /api/buses` - Get all buses
- `GET /api/buses/:id` - Get bus by ID
- `POST /api/buses` - Create new bus
- `PUT /api/buses/:id` - Update bus
- `DELETE /api/buses/:id` - Delete bus

### Routes
- `GET /api/routes` - Get all routes
- `GET /api/routes/:id` - Get route by ID
- `POST /api/routes` - Create new route
- `PUT /api/routes/:id` - Update route
- `DELETE /api/routes/:id` - Delete route

### Schedules
- `GET /api/schedules` - Get all schedules (supports ?routeId and ?busId filters)
- `GET /api/schedules/:id` - Get schedule by ID
- `POST /api/schedules` - Create new schedule
- `PUT /api/schedules/:id` - Update schedule

### Bookings
- `GET /api/bookings` - Get all bookings (supports ?userId filter)
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create new booking
- `DELETE /api/bookings/:id` - Cancel booking

### Drivers
- `GET /api/drivers` - Get all drivers
- `GET /api/drivers/:id` - Get driver by ID
- `POST /api/drivers` - Create new driver
- `PUT /api/drivers/:id` - Update driver

### Maintenance
- `GET /api/maintenance` - Get all maintenance records (supports ?busId filter)
- `GET /api/maintenance/:id` - Get maintenance record by ID
- `POST /api/maintenance` - Create new maintenance record
- `PUT /api/maintenance/:id` - Update maintenance record

### Health Check
- `GET /api/health` - Check if backend is running

## Example Requests

### Sign Up
\`\`\`bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "passenger@example.com",
    "password": "password123",
    "name": "John Doe",
    "role": "passenger",
    "phone": "1234567890"
  }'
\`\`\`

### Login
\`\`\`bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "passenger@example.com",
    "password": "password123"
  }'
\`\`\`

### Get All Buses
\`\`\`bash
curl http://localhost:5000/api/buses
\`\`\`

### Create a Bus
\`\`\`bash
curl -X POST http://localhost:5000/api/buses \
  -H "Content-Type: application/json" \
  -d '{
    "busNumber": "BUS-003",
    "capacity": 50,
    "model": "Volvo B11R",
    "registrationNumber": "MH-01-AB-1236",
    "status": "active"
  }'
\`\`\`

## Data Persistence

The backend uses a JSON file (`db/data.json`) for data persistence. This file is automatically created on first run with default data including:
- 3 sample users (passenger, driver, admin)
- 2 sample buses
- 2 sample routes
- 2 sample schedules

## CORS Configuration

The backend is configured to accept requests from any origin. For production, update the CORS configuration in `server.js`:

\`\`\`javascript
app.use(cors({
  origin: 'https://yourdomain.com'
}));
\`\`\`

## Environment Variables

Create a `.env` file in the backend directory:

\`\`\`
PORT=5000
NODE_ENV=development
\`\`\`

## Connecting Frontend to Backend

Update your frontend API client to point to the backend server:

\`\`\`javascript
const API_BASE_URL = 'http://localhost:5000/api';
\`\`\`

For production, update to your deployed backend URL:

\`\`\`javascript
const API_BASE_URL = 'https://your-backend-domain.com/api';
\`\`\`

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, change it in `.env`:
\`\`\`
PORT=5001
\`\`\`

### CORS Errors
Make sure the frontend is making requests to the correct backend URL and the backend CORS is properly configured.

### Data Not Persisting
Check that the `db` folder exists and has write permissions. The `data.json` file should be created automatically.

## License

MIT
