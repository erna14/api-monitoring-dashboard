// This file is a "Real-time communication layer"
// It handles WebSockets + authentication + rooms

// Server: Socket.io server instance
// Socket: Individual client connection
// jsonwebtoken: JWT verification
import { Server, Socket } from "socket.io";
import jwt from "jsonwebtoken";

let io: Server;

interface SocketAuth {
  userId?: string;
  email?: string;
}

export const initSocket = (httpServer: any) => {
  io = new Server(httpServer, {
    cors: { origin: "*" },
  });

  // Authentication middleware for sockets
  io.use((socket: Socket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(" ")[1];

    if (!token) {
      return next(new Error("Authentication error: No token provided"));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "SECRET_KEY") as { email: string; userId: string };
      (socket.data as SocketAuth).userId = decoded.userId;
      (socket.data as SocketAuth).email = decoded.email;
      next();
    } catch (error) {
      next(new Error("Authentication error: Invalid token"));
    }
  });

  io.on("connection", (socket: Socket) => {
    const auth = socket.data as SocketAuth;
    console.log(`[Socket] Client connected: ${socket.id} (User: ${auth.email})`);

    // Join user-specific room for targeted updates
    if (auth.userId) {
      socket.join(`user-${auth.userId}`);
      console.log(`[Socket] User ${auth.email} joined room: user-${auth.userId}`);
    }

    socket.on("disconnect", () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`);
    });

    // Allow clients to request current status of all their endpoints
    socket.on("request-status", async () => {
      console.log(`[Socket] Status requested by ${socket.id}`);
      // Trigger immediate check for all user's endpoints
      if (auth.userId) {
        const { getEndpoints } = await import("../services/monitor.service");
        const endpoints = getEndpoints();
        const userEndpoints = endpoints.filter(ep => ep.userId === auth.userId);
        
        // Trigger immediate health check for each endpoint
        const { checkApiHealth } = await import("../services/monitor.service");
        userEndpoints.forEach(endpoint => {
          checkApiHealth(endpoint);
        });
      }
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized");
  }
  return io;
};
