import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import taskRoutes from "./routes/task.routes.js";
import { notFound, errorHandler } from "./middleware/error.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(express.json());

  app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") || ["http://localhost:3000"],
    credentials: true
  }));

  app.use(morgan("dev"));

  app.use("/api/v1", rateLimit({ windowMs: 60_000, max: 120 }));

  app.get("/health", (req, res) => res.json({ ok: true }));

  app.use("/api/v1/auth", authRoutes);
  app.use("/api/v1", userRoutes);
  app.use("/api/v1", taskRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
