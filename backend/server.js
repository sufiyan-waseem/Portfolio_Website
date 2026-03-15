import open from "open";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import projectRoutes from "./routes/projectRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
console.log("MONGO_URI VALUE =>", process.env.MONGO_URI);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

// API Routes
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("Portfolio Backend Running 🚀");
});

// Server Listen
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running on ${PORT}`);

  if (process.env.NODE_ENV !== "production") {
    try {
      await open(`http://localhost:${PORT}`);
    } catch {
      console.log("Could not open browser");
    }
  }
});
