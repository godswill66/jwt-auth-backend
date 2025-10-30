const mongoose = require("mongoose");

/**
 * Connects to the MongoDB database using the URI from environment variables.
 * Exits the process if the URI is missing or the connection fails.
 */
const connectDB = async () => {
  try {
    // Check if the connection URL was read successfully from the .env file
    if (!process.env.MONGODB_URI) {
      console.error(
        "FATAL: MONGODB_URI is not defined in .env file. Please check your .env configuration."
      );
      process.exit(1);
    }

    // Connect to MongoDB using the URI.
    // Mongoose now handles connection configuration internally,
    // making options like useNewUrlParser and useUnifiedTopology unnecessary.
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    // Log the full error message and exit the process if connection fails
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
