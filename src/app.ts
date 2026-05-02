import express from "express";
import type { Application } from "express";
import cors from "cors";
import morgan from "morgan";
import ErrorHandler  from "./common/errors/error.handler.js"
import userRoutes from "./modules/users/index.js";

const app: Application = express();
const allowedOrigins = ["http://localhost:5173"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Request origin not allowed"));
    },
    methods: ["GET", "POST", "PATCH", "DELETE", "PUT"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "connected",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.use("/template", userRoutes);
app.use(ErrorHandler);

export default app;