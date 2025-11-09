const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");
require('dotenv').config();

// Import routes
const otpRoutes = require('./routes/otpRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Connect to MongoDB with proper error handling
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bulksms';

console.log('Attempting to connect to MongoDB at:', MONGODB_URI);

mongoose.connect(MONGODB_URI)
  try {
    console.log("Connected to mongoDB")
  } catch (error) {
    console.log("Unable to connect to mongoDB")
  };
// Mount routes with /api prefix
app.use('/api', otpRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));