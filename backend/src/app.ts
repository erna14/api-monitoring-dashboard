// Think of app.ts as "what my server does", not how it's hosted
import express from "express"; // web framework
import cors from "cors"; // allow cross-origin requests
import dotenv from "dotenv"; // load environment variables
import authRoutes from "./routes/auth.routes"; // feature-based route files
import apiRoutes from "./routes/api.routes"; // API routes


dotenv.config(); // load environment variables from .env

const app = express(); // create express app instance, but does not start listening yet

app.use(cors()); // enable CORS for all routes
app.use(express.json()); // allows our API to accept JSON in the request body

// Health check endpoint:
// - used by monitoring tools
// - used by load balancers
// - used by us to check if the server is running
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/endpoints", apiRoutes);

export default app;

// SUMMARY OF app.ts:
// - Configures middleware
// - Registers routes
// - Defines API behavior
// - Does NOT open a port