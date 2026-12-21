// This file connects the backend to MongoDB Atlas.
const mongoose = require("mongoose");

async function connectDB() {
  try {
    // MONGO_URI comes from the .env file. It is secret.
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    process.exit(1); // Stop the server if database is not connected
  }
}

module.exports = connectDB;
