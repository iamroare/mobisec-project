const express = require("express");
const cors = require("cors");
const connectDB = require("./config/dbConnection");
const userRoutes = require("./route/userRoutes");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors());

// DB Connection
connectDB();

// Routes
app.use("/api", userRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
