const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');

env.config();
const app = express(); //express app object

//configuring body Parser
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());


// Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Movie Booking Backend is running 🚀",
    environment: process.env.NODE_ENV,
  });
});

// Server Port
const PORT = process.env.PORT || 3000;

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
