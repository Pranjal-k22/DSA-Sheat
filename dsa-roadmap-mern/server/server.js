require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const progressRoutes = require('./routes/progressRoutes');
const noteRoutes = require('./routes/noteRoutes');
const timerRoutes = require('./routes/timerRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/timers', timerRoutes);

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'DSA Roadmap MERN API Server',
    frontend: 'http://localhost:3000',
    health: 'http://localhost:5000/api/health',
    endpoints: ['/api/auth', '/api/progress', '/api/notes', '/api/timers']
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'DSA Roadmap MERN API Backend Running 🚀', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`🚀 Express Backend Server running on http://localhost:${PORT}`);
});
