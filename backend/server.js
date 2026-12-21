// This is the starting file of the backend.
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const expenseRoutes = require("./routes/expenseRoutes");

// Read values from the .env file.
dotenv.config();

// Connect to MongoDB Atlas.
connectDB();

const app = express();

// Allow React frontend to call this backend.
app.use(cors());

// Allow the backend to read JSON data from requests.
app.use(express.json());

// Simple route to check if the backend is running.
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// All expense routes start with /api/expenses.
app.use("/api/expenses", expenseRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
