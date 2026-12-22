
import "dotenv/config";
import http from "node:http";

import app from "./app.js";
import { initializeSocketServer } from "./realtime/socket.js";

const PORT = Number(process.env.PORT) || 3000;

const httpServer = http.createServer(app);
initializeSocketServer(httpServer);

httpServer.listen(PORT, "0.0.0.0", () => {
  console.log("--------------------------------");
  console.log("       BEGINCHILD API");
  console.log("--------------------------------");
  console.log(`Serveur : http://localhost:${PORT}`);
  console.log(`Socket.IO : ws://localhost:${PORT}`);
  console.log(`Environnement : ${process.env.NODE_ENV ?? "development"}`);
  console.log("--------------------------------");
});
