const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
require("dotenv").config(); // ✅ safe for local + render

const pool = require("./config/db");

const app = express(); // ✅ app FIRST

/* ---------- Middlewares ---------- */
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());

console.log(`🔹 Environment: ${process.env.NODE_ENV || "development"}`);
console.log(`🔹 DB Name: ${process.env.DB_NAME || "using DATABASE_URL"}`);

/* ---------- Routes ---------- */
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

const companyRoutes = express.Router();
const { upsertProfile, getProfile } = require("./controllers/companyController");
const authMiddleware = require("./middleware/authMiddleware");

companyRoutes.post("/profile", authMiddleware, upsertProfile);
companyRoutes.get("/profile", authMiddleware, getProfile);
app.use("/api/company", companyRoutes);

/* ---------- Health ---------- */
app.get("/health", (req, res) => {
  res.json({ success: true, message: "Backend is running 🚀" });
});

/* ---------- DB Test ---------- */
app.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT current_database() as db, NOW() as time"
    );
    res.json({
      success: true,
      db: result.rows[0].db,
      time: result.rows[0].time,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

/* ---------- Error Handler ---------- */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* ---------- Server ---------- */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
