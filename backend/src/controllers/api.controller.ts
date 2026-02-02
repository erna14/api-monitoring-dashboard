import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { AuthRequest } from "../middlewares/auth.middleware";
import { startMonitoring, stopMonitoring, addEndpoint, removeEndpoint } from "../services/monitor.service";

export type BodyType = "none" | "json" | "form-urlencoded" | "raw";

export interface ApiEndpoint {
  id: string;
  name: string;
  url: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  userId: string;
  interval?: number; // in seconds
  bodyType?: BodyType | null; // type of request body
  body?: string | null; // request body content
  headers?: Record<string, string> | null; // custom request headers
  createdAt: Date;
}

// In-memory storage for endpoints (replace with database in production)
export const endpoints: ApiEndpoint[] = [];

export const getEndpoints = async (req: Request, res: Response) => {
  try {
    const authReq = req as AuthRequest;
    const userId = authReq.user?.userId;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userEndpoints = endpoints.filter((ep) => ep.userId === userId);
    res.json({ endpoints: userEndpoints });
  } catch (error) {
    console.error("Get endpoints error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createEndpoint = async (req: Request, res: Response) => {
  try {
    const authReq = req as AuthRequest;
    const userId = authReq.user?.userId;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { name, url, method = "GET", interval = 30, bodyType, body, headers } = req.body;

    if (!name || !url) {
      return res.status(400).json({ message: "Name and URL are required" });
    }

    // Validate URL
    try {
      new URL(url);
    } catch {
      return res.status(400).json({ message: "Invalid URL format" });
    }

    const methodUpper = method.toUpperCase() as ApiEndpoint["method"];
    
    // Validate body is valid JSON when bodyType is json
    if (bodyType === "json" && body != null && body !== "") {
      try {
        JSON.parse(body);
      } catch {
        return res.status(400).json({ message: "Body must be valid JSON" });
      }
    }

    const newEndpoint: ApiEndpoint = {
      id: uuidv4(),
      name,
      url,
      method: methodUpper,
      userId,
      interval: interval * 1000, // Convert to milliseconds
      bodyType: bodyType || null,
      body: body || null,
      headers: headers && typeof headers === "object" && Object.keys(headers).length > 0 ? headers : null,
      createdAt: new Date(),
    };

    endpoints.push(newEndpoint);
    addEndpoint(newEndpoint);
    startMonitoring(newEndpoint);

    console.log(`[API] Endpoint created: ${newEndpoint.name} by user ${userId}`);
    res.status(201).json({ message: "Endpoint created and monitoring started", endpoint: newEndpoint });
  } catch (error) {
    console.error("Create endpoint error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteEndpoint = async (req: Request, res: Response) => {
  try {
    const authReq = req as AuthRequest;
    const userId = authReq.user?.userId;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { id } = req.params;
    const endpointIndex = endpoints.findIndex((ep) => ep.id === id && ep.userId === userId);

    if (endpointIndex === -1) {
      return res.status(404).json({ message: "Endpoint not found" });
    }

    const endpoint = endpoints[endpointIndex];
    endpoints.splice(endpointIndex, 1);
    stopMonitoring(endpoint.id);
    removeEndpoint(endpoint.id);

    res.json({ message: "Endpoint deleted" });
  } catch (error) {
    console.error("Delete endpoint error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
