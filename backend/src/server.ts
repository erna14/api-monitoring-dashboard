// Think of server.ts as "Boot the backend"
import http from "http"; // Node's native HTTP server
import dotenv from "dotenv"; 
import app from "./app"; // Express app instance we created in app.ts earlier
import { initSocket } from "./sockets/socket"; // Socket.io initialization


dotenv.config(); // load environment variables from .env again

// Why not app.listen()? Because socket.io needs the raw HTTP server.
// This line:
// - Wraps Express inside a Node HTTP server
// - Allows Socket.io to attach to it
const server = http.createServer(app); 
const PORT = process.env.PORT || 4000;

initSocket(server);

// Start the server
// Now: 
// - REST API works
// - Socket.io works
// - JWT authentication works
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Socket.io initialized`);
});
