import express from "express";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import availabilityRoutes from "./routes/availabilityRoutes.js";

const app = express();

app.use(express.json());
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}))

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/availability", availabilityRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

export default app;
