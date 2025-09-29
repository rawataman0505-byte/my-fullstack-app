// backend/index.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3001; // Default port 3000

// Middleware
app.use(cors());
app.use(express.json());

// Test endpoint
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from the backend!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
