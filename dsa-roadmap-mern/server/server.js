require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const connectDB = require('./config/db');

const parseCookies = require('./middleware/cookieParser');
const requestId = require('./middleware/requestId');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

const authV1Routes = require('./routes/auth.routes');
const roadmapV1Routes = require('./routes/roadmap.routes');
const progressV1Routes = require('./routes/progress.routes');
const timerV1Routes = require('./routes/timer.routes');
const analyticsV1Routes = require('./routes/analytics.routes');
const noteV1Routes = require('./routes/note.routes');
const companyV1Routes = require('./routes/company.routes');
const aiV1Routes = require('./routes/ai.routes');
const roomV1Routes = require('./routes/room.routes');
const notificationV1Routes = require('./routes/notification.routes');
const adminV1Routes = require('./routes/admin.routes');
const NotificationService = require('./services/NotificationService');
const AdminService = require('./services/AdminService');
const authRoutes = require('./routes/authRoutes');
const progressRoutes = require('./routes/progressRoutes');
const noteRoutes = require('./routes/noteRoutes');
const timerRoutes = require('./routes/timerRoutes');

const initSocketServer = require('./sockets/socketServer');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect Database
connectDB();

// Core Middleware
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use(parseCookies);
app.use(requestId);
app.use(requestLogger);

// API Routes
app.use('/api/v1/auth', authV1Routes);
app.use('/api/v1/progress', progressV1Routes);
app.use('/api/v1/timer', timerV1Routes);
app.use('/api/v1/analytics', analyticsV1Routes);
app.use('/api/v1/notes', noteV1Routes);
app.use('/api/v1/companies', companyV1Routes);
app.use('/api/v1/ai', aiV1Routes);
app.use('/api/v1/rooms', roomV1Routes);
app.use('/api/v1/notifications', notificationV1Routes);
app.use('/api/v1/reminders', notificationV1Routes);
app.use('/api/v1/admin', adminV1Routes);
app.use('/api/v1', roadmapV1Routes);
app.use('/api/auth', authRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/timers', timerRoutes);

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'DSA Roadmap MERN Enterprise API Server',
    version: '2.0.0',
    frontend: 'http://localhost:3000',
    health: 'http://localhost:5000/api/health',
    endpoints: ['/api/v1/auth', '/api/v1/roadmaps', '/api/v1/problems', '/api/v1/progress', '/api/v1/timer', '/api/v1/analytics', '/api/v1/notes', '/api/v1/companies', '/api/v1/ai', '/api/v1/rooms', '/api/progress', '/api/notes', '/api/timers'],
    docs: 'http://localhost:5000/api/v1/docs'
  });
});

app.get('/api/v1/docs', (req, res) => {
  const openapiSpec = require('./docs/openapi.json');
  res.json(openapiSpec);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'DSA Roadmap MERN API Backend Running 🚀', timestamp: new Date() });
});

// Central Error Handling Middleware
app.use(errorHandler);

// HTTP & Socket.IO Server Initialization
const server = http.createServer(app);
const io = initSocketServer(server);

// Initialize Notification Service Socket & Smart Scheduler
NotificationService.setSocketIO(io);
NotificationService.startSmartScheduler();

// Initialize Admin Seeders
AdminService.seedDefaultPrompts();
AdminService.seedDefaultSettings();

server.listen(PORT, () => {
  console.log(`🚀 Enterprise Express & Socket.IO Realtime Server running on http://localhost:${PORT}`);
});
