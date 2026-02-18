import authRoutes from "./routes/auth.js";
import charityRoutes from "./routes/charity.js";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import dayRoutes from "./routes/day.js";
import kindnessRoutes from "./routes/kindness.js";




dotenv.config();

const app = express();
app.use(cors({
  origin: "*",
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"]
}));

app.use(express.json());
app.use("/api/charity", charityRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/day", dayRoutes);
app.use("/api/kindness", kindnessRoutes);



app.get("/", (req, res) => {
  res.json({ ok: true, message: "Ramadan backend running ✅" });
});

const PORT = process.env.PORT || 4000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`✅ Server running: http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });
