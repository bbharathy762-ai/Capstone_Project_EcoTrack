
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const reportRoutes = require("./routes/reportRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded waste photos
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to EcoTrack Smart Waste Management API!");
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "EcoTrack API is working!",
    database: "Connected"
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/admin", adminRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`EcoTrack server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
