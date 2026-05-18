require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./utils/db");
const explainRoutes = require("./routes/explainRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB (optional — app works without it)
connectDB();

// Middleware — allow local dev and Vercel production
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://code-pilot-alpha.vercel.app",
    /\.vercel\.app$/  // allow all Vercel preview URLs too
  ]
}));
app.use(express.json());

// Routes
app.use("/api", explainRoutes);

// Health check
app.get("/", (req, res) => res.json({ status: "CodePilot API running" }));

const server = app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// Handle port already in use — kill and retry on next port
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is in use. Try running: fuser -k ${PORT}/tcp`);
    process.exit(1);
  }
});
