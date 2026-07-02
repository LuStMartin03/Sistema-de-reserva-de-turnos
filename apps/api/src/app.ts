import express from "express";
import cors from "cors";

import appointmentRoutes from "./routes/appointment.routes";
import timeSlotRoutes from "./routes/timeSlot.routes";
import serviceRoutes from "./routes/service.routes";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

const allowedOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

app.use(express.json({ limit: "100kb" }));

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/services", serviceRoutes);
app.use("/time-slots", timeSlotRoutes);
app.use("/appointments", appointmentRoutes);

app.use(errorHandler);

export default app;
