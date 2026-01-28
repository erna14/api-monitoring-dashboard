# API Monitoring Dashboard Backend

A Node.js/Express backend for monitoring API endpoints with real-time WebSocket updates.

## Features

- ✅ User registration and authentication (JWT)
- ✅ API endpoint management (add/delete endpoints)
- ✅ Real-time API health monitoring via WebSockets
- ✅ Automatic periodic health checks
- ✅ User-specific endpoint isolation

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create a `.env` file** (copy from `.env.example` if available):
   ```
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=4000
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - Login
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
  Returns: `{ token, user: { id, email } }`

### API Endpoints Management

All endpoints require authentication (Bearer token in Authorization header).

- `GET /api/endpoints` - Get all endpoints for the authenticated user
- `POST /api/endpoints` - Create a new endpoint to monitor
  ```json
  {
    "name": "My API",
    "url": "https://api.example.com/health",
    "method": "GET",
    "interval": 30
  }
  ```
- `DELETE /api/endpoints/:id` - Delete an endpoint

## WebSocket Connection

Connect to the Socket.io server and authenticate:

```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:4000', {
  auth: {
    token: 'your-jwt-token-here'
  }
});

socket.on('connect', () => {
  console.log('Connected to server');
});

socket.on('api-status', (data) => {
  console.log('API Status Update:', data);
  // {
  //   endpointId: string,
  //   name: string,
  //   url: string,
  //   status: "UP" | "DOWN",
  //   responseTime: number,
  //   statusCode: number,
  //   timestamp: Date,
  //   error?: string
  // }
});
```

## Project Structure

```
src/
├── app.ts                 # Express app setup
├── server.ts              # HTTP server and Socket.io initialization
├── controllers/
│   ├── auth.controller.ts # Authentication logic
│   └── api.controller.ts  # API endpoint management
├── models/
│   └── user.model.ts      # User data model
├── middlewares/
│   └── auth.middleware.ts # JWT authentication middleware
├── routes/
│   ├── auth.routes.ts     # Auth routes
│   └── api.routes.ts      # API endpoint routes
├── services/
│   └── monitor.service.ts # API health monitoring service
└── sockets/
    └── socket.ts          # Socket.io setup and authentication
```

## Notes

- Currently uses in-memory storage (users and endpoints). For production, replace with a database (MongoDB, PostgreSQL, etc.)
- JWT tokens expire after 24 hours
- Default monitoring interval is 30 seconds
- API health checks have a 10-second timeout
