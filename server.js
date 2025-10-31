const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const path = require('path'); // Add path for serving static files

const connectDB = require('./config/database');
const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');
const uploadRoutes = require('./routes/uploads'); // New upload routes

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// --- Middleware ---

// 1. Core Body Parser for JSON (must be at the top)
app.use(express.json());

// 2. Security Headers
// Allow cross-origin loading of images and other static assets
app.use(helmet({
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

// 3. CORS
app.use(cors({
    origin: process.env.NODE_ENV === 'production' ? 'your-domain.com' : '*',
    credentials: true
}));

// 4. Rate Limiting (applied to all /api routes)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: {
        error: 'Too many requests from this IP, please try again later.'
    }
});
app.use('/api', limiter);

// --- Routes ---
app.use('/api/auth', authRoutes);
app.use('/api', protectedRoutes);
app.use('/api/uploads', uploadRoutes); // New upload routes
// Serve uploaded files statically with CORS enabled for cross-origin embedding
app.use('/uploads', cors(), express.static(path.join(__dirname, 'uploads')));

// --- Error Handling and Health Check ---

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running successfully',
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Internal Server Error',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

module.exports = app;