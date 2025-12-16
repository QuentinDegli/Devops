require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 1993;

// Import routes
const musicsRoutes = require('./routes/musics');

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use('/api/musics', musicsRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Music API',
    endpoints: {
      'GET /api/musics': 'Get all musics',
      'GET /api/musics/:id': 'Get music by ID',
      'POST /api/musics': 'Create new music',
      'PUT /api/musics/:id': 'Update music by ID',
      'DELETE /api/musics/:id': 'Delete music by ID'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Music API server is running on http://localhost:${PORT}`);
});
