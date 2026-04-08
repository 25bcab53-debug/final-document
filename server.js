// server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ DB Error:", err));

// Schema
const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
}, { timestamps: true });

const Contact = mongoose.model("Contact", ContactSchema);

// ROUTES

// Test route (IMPORTANT)
app.get("/", (req, res) => {
  res.send("API Running");
});

// Fix for browser test
app.get("/api/contact", (req, res) => {
  res.send("Use POST to send data");
});

// MAIN ROUTE
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and Email required"
      });
    }

    const newContact = new Contact({
      name,
      email,
      message
    });

    await newContact.save();

    res.json({
      message: "✅ Message saved successfully"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "❌ Server error"
    });
  }
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});