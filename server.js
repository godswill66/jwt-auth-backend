const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();
const connectDB = require('./config/db'); // Assuming this function connects to the DB
const userRoutes = require('./routes/user');
const homeRoutes = require('./routes/home');
const aboutRoutes = require('./routes/about');
const authRoutes = require('./routes/auth');

const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/', homeRoutes);
app.use('/about', aboutRoutes);
app.use('/auth', authRoutes);

/**
 * Initializes the database connection and then starts the Express server.
 */
async function startServer() {
  try {
    console.log('Attempting to connect to the database...');
    // 1. Wait for the database connection to be established BEFORE listening
    await connectDB();
    console.log('Database connection sequence complete.');

    // 2. Start the Express server only after the DB is ready
    app.listen(port, () => {
      console.log(`Server is running and listening on port ${port}`);
    });
  } catch (error) {
    // This catch block handles errors if the initial connection failed
    console.error('Fatal Error: Failed to start server.', error);
    process.exit(1);
  }
}

// Execute the startup sequence
startServer();
