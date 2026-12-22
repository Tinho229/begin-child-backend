
import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import cultureRoutes from "./routes/culture.routes.js";
import challengeRoutes from "./routes/challenge.routes.js";
import learningRoutes from "./routes/learning.routes.js";


const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL?.split(",") ?? true
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (_req, res) => {
  return res.status(200).json({
    success: true,
    message: "BeginChild API fonctionne correctement."
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/culture", cultureRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/learning", learningRoutes);

app.use((_req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route introuvable."
  });
});

app.use(errorMiddleware);

export default app;
