import express from "express";
import mongoose from "mongoose";
import performanceRoutes from "./routes/performance.js";
import cors from "cors";

console.log("backend starting...");

mongoose.connect("mongodb://127.0.0.1:27017/mgnrega")
    .then(() => console.log("✅ MongoDB connected locally"))
    .catch((err) => console.log("❌ MongoDB connection error:", err));

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("MGNREGA Backend is running successfully!");
});

app.use("/api/mgnrega", performanceRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
