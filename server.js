const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const Property = require('./models/Property');
const { seedData } = require('./utils/seed');

// Load environment variables
dotenv.config();

// Connect Database & Auto-Seed if database is empty
const initDB = async () => {
  await connectDB();
  try {
    const count = await Property.countDocuments();
    if (count === 0) {
      console.log('Database empty on startup. Triggering automatic Indian Metro seeding...');
      await seedData();
    }
  } catch (err) {
    console.error('Error during auto-seed check:', err.message);
  }
};

initDB();

const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Enable CORS
app.use(
  cors({
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/properties', require('./routes/propertyRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'HouseHunt Indian Metro Housing API Server is running smoothly',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Handle 404 routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `API Route not found: ${req.originalUrl}`
  });
});

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`=================================`);
  console.log(`HouseHunt Indian Metro Server running`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Port: ${PORT}`);
  console.log(`=================================`);
});

process.on('unhandledRejection', (err, promise) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
});
