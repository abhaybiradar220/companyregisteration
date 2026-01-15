const { Pool } = require("pg");
require("dotenv").config();

/*
  LOCAL  → uses DB_HOST, DB_PORT, etc
  RENDER → uses DATABASE_URL
*/

let pool;

if (process.env.DATABASE_URL) {
  // ✅ Production (Render)
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false,
    },
  });
  console.log("✅ Using Render PostgreSQL (DATABASE_URL)");
} else {
  // ✅ Local development
  pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
  console.log("✅ Using Local PostgreSQL");
}

/* Optional test */
pool.query("SELECT 1")
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch((err) => console.error("❌ PostgreSQL error:", err.message));

module.exports = pool;
