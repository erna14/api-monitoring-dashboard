import { getIO } from "../sockets/socket";
import { ApiEndpoint } from "../controllers/api.controller";

interface ApiStatus {
  endpointId: string;
  name: string;
  url: string;
  status: "UP" | "DOWN";
  responseTime?: number;
  statusCode?: number;
  timestamp: Date;
  error?: string;
}

const monitoringIntervals: Map<string, NodeJS.Timeout> = new Map();
const monitoredEndpoints: Map<string, ApiEndpoint> = new Map();

export const emitApiStatus = (data: ApiStatus, userId?: string) => {
  const io = getIO();
  
  // If userId is provided, emit only to that user's room
  if (userId) {
    const room = `user-${userId}`;
    const clientsInRoom = io.sockets.adapter.rooms.get(room)?.size || 0;
    io.to(room).emit("api-status", data);
    if (clientsInRoom > 0) {
      console.log(`[Socket] Emitted status for ${data.name} to user room (${clientsInRoom} client(s) connected)`);
    }
  } else {
    // Otherwise broadcast to all (for testing)
    io.emit("api-status", data);
  }
};

const BODY_TYPE_CONTENT_TYPE: Record<string, string> = {
  json: "application/json",
  "form-urlencoded": "application/x-www-form-urlencoded",
  raw: "text/plain",
};

export const checkApiHealth = async (endpoint: ApiEndpoint) => {
  const startTime = Date.now();
  console.log(`[Monitor] Checking ${endpoint.name} (${endpoint.url})...`);

  const defaultHeaders: Record<string, string> = {
    "User-Agent": "API-Monitor/1.0",
  };

  const headers = {
    ...defaultHeaders,
    ...(endpoint.headers || {}),
  };

  const hasBody = ["POST", "PUT", "PATCH"].includes(endpoint.method) && 
                  endpoint.bodyType && 
                  endpoint.bodyType !== "none" && 
                  endpoint.body;
  
  // Set Content-Type based on bodyType if not already set in custom headers
  if (hasBody && endpoint.bodyType && !headers["Content-Type"]) {
    const contentType = BODY_TYPE_CONTENT_TYPE[endpoint.bodyType];
    if (contentType) {
      headers["Content-Type"] = contentType;
    }
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    const fetchOptions: RequestInit = {
      method: endpoint.method,
      signal: controller.signal,
      headers,
    };

    if (hasBody) {
      fetchOptions.body = endpoint.body!;
    }

    const response = await fetch(endpoint.url, fetchOptions);

    clearTimeout(timeoutId);
    const responseTime = Date.now() - startTime;
    const isUp = response.ok; // 200-299 status codes

    const status: ApiStatus = {
      endpointId: endpoint.id,
      name: endpoint.name,
      url: endpoint.url,
      status: isUp ? "UP" : "DOWN",
      responseTime,
      statusCode: response.status,
      timestamp: new Date(),
    };

    console.log(`[Monitor] ${endpoint.name}: ${status.status} (${responseTime}ms, ${response.status})`);
    emitApiStatus(status, endpoint.userId);
  } catch (error: any) {
    const responseTime = Date.now() - startTime;
    const status: ApiStatus = {
      endpointId: endpoint.id,
      name: endpoint.name,
      url: endpoint.url,
      status: "DOWN",
      responseTime,
      timestamp: new Date(),
      error: error.message || "Request failed",
    };

    console.log(`[Monitor] ${endpoint.name}: DOWN (${responseTime}ms) - ${status.error}`);
    emitApiStatus(status, endpoint.userId);
  }
};

export const startMonitoring = (endpoint: ApiEndpoint) => {
  // Stop existing monitoring if any
  stopMonitoring(endpoint.id);

  console.log(`[Monitor] Starting monitoring for ${endpoint.name} (${endpoint.url}) - interval: ${(endpoint.interval || 30000) / 1000}s`);

  // Initial check
  checkApiHealth(endpoint);

  // Set up interval
  const interval = endpoint.interval || 30000; // Default 30 seconds
  const intervalId = setInterval(() => {
    checkApiHealth(endpoint);
  }, interval);

  monitoringIntervals.set(endpoint.id, intervalId);
  monitoredEndpoints.set(endpoint.id, endpoint);
};

export const stopMonitoring = (endpointId: string) => {
  const intervalId = monitoringIntervals.get(endpointId);
  if (intervalId) {
    clearInterval(intervalId);
    monitoringIntervals.delete(endpointId);
    monitoredEndpoints.delete(endpointId);
  }
};

export const addEndpoint = (endpoint: ApiEndpoint) => {
  monitoredEndpoints.set(endpoint.id, endpoint);
};

export const removeEndpoint = (endpointId: string) => {
  stopMonitoring(endpointId);
};

export const getEndpoints = () => {
  return Array.from(monitoredEndpoints.values());
};
