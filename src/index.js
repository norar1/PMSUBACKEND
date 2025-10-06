import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import fs from "fs";
import cookieParser from "cookie-parser";

import userRoutes from "./routes/userRoutes.js";
import authRoute from "./routes/authRoute.js";
import cropRoutes from "./routes/cropRoutes.js";
import barangayYieldsRoute from "./routes/barangayYieldsRoute.js";
import profileRoutes from "./routes/profileRoutes.js";
import passwordRoutes from "./routes/passwordRoutes.js";
import cropPriceRoutes from "./routes/barangayCropPriceRoute.js";
import approvalRoutes from "./routes/approvalRoutes.js";
import barangayRoute from "./routes/barangayRoute.js";
import logRoutes from "./routes/logRoutes.js";
import backupRoutes from "./routes/backupRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import topCropsRoutes from "./routes/topCropsRoutes.js";
import geospatialRoutes from "./routes/geospatialRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const uploadDir = "uploads";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

import cors from "cors";

const allowedOrigins = [
  "http://localhost:5173",
  "https://frontend-fs3o.onrender.com"
];

app.use(
  cors({
<<<<<<< HEAD
    origin: (incomingOrigin, callback) => {
      // Allow requests with no origin (server-to-server or curl)
      if (!incomingOrigin) return callback(null, true);

      // In development allow any localhost or 127.0.0.1 origin (various Vite ports)
      if (process.env.NODE_ENV !== 'production') {
        try {
          const host = incomingOrigin.toLowerCase();
          if (host.startsWith('http://localhost') || host.startsWith('http://127.0.0.1')) {
            return callback(null, true);
          }
        } catch (e) {
          // fallthrough to allowed list
        }
=======
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
>>>>>>> aab42b2acab1244de2655edc5bb72019a8716e68
      }

      // Fallback to a small allowlist (production should use env var FRONTEND_URL)
      const allowed = [process.env.FRONTEND_URL, 'http://localhost:5173', 'http://localhost:5175'].filter(Boolean);
      if (allowed.includes(incomingOrigin)) return callback(null, true);

      return callback(new Error('Not allowed by CORS'));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

<<<<<<< HEAD
=======


>>>>>>> aab42b2acab1244de2655edc5bb72019a8716e68
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/favicon.ico", (req, res) => {
  res
    .status(200)
    .type("image/svg+xml")
    .send(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#14b8a6"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#g)"/><path d="M18 33.5c5.5-4.7 9.7-7 15-7 5.3 0 9.5 2.3 15 7-5.5 4.7-9.7 7-15 7-5.3 0-9.5-2.3-15-7z" fill="#ecfdf5"/><circle cx="32" cy="33.5" r="6" fill="#059669"/></svg>`
    );
});

app.use("/import.meta.env.VITE_API_URL", userRoutes);
app.use("/import.meta.env.VITE_API_URL/auth", authRoute);
app.use("/import.meta.env.VITE_API_URL/crops", cropRoutes);
app.use("/import.meta.env.VITE_API_URL/barangay-yields", barangayYieldsRoute);
app.use("/import.meta.env.VITE_API_URL/profile", profileRoutes);
app.use("/import.meta.env.VITE_API_URL/password", passwordRoutes);
app.use("/import.meta.env.VITE_API_URL", cropPriceRoutes);
app.use("/import.meta.env.VITE_API_URL/approvals", approvalRoutes);
app.use("/import.meta.env.VITE_API_URL/barangays", barangayRoute);
app.use("/import.meta.env.VITE_API_URL/logs", logRoutes);
app.use("/import.meta.env.VITE_API_URL/backups", backupRoutes);
app.use("/import.meta.env.VITE_API_URL", notificationRoutes);
app.use("/import.meta.env.VITE_API_URL", dashboardRoutes);
app.use("/import.meta.env.VITE_API_URL", geospatialRoutes);
app.use("/import.meta.env.VITE_API_URL/recommendations", recommendationRoutes);
app.use("/import.meta.env.VITE_API_URL/top-crops", topCropsRoutes);

app.use("/uploads", express.static(uploadDir));

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
