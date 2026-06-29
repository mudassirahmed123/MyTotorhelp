const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors()); // Allow frontend to communicate with API
app.use(express.json()); // Parse JSON request bodies

// API routes
const contactRoutes = require('./routes/contact');
const authRoutes = require('./routes/auth');
const coursesRoutes = require('./routes/courses');
const testimonialsRoutes = require('./routes/testimonials');
const teachersRoutes = require('./routes/teachers');
const uploadRoutes = require('./routes/upload');

app.use('/api/contact', contactRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/testimonials', testimonialsRoutes);
app.use('/api/teachers', teachersRoutes);
app.use('/api/upload', uploadRoutes);

// Simple health check / test route
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'Academy Website API is running successfully.'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong on the server.'
  });
});

// Start listening
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Test status at: http://localhost:${PORT}/`);
});
