require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const helmet     = require('helmet');
const compression= require('compression');
const morgan     = require('morgan');
const path       = require('path');
const emailSvc   = require('./src/services/emailService');

const authRoutes        = require('./src/routes/auth');
const serviceRoutes     = require('./src/routes/services');
const employeeRoutes    = require('./src/routes/employees');
const reservationRoutes = require('./src/routes/reservations');
const productRoutes     = require('./src/routes/products');
const reviewRoutes      = require('./src/routes/reviews');
const statsRoutes       = require('./src/routes/stats');
const clientRoutes      = require('./src/routes/clients');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Security & compression ──────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(compression());

// ── CORS ────────────────────────────────────────────────────
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:5173',
  'http://localhost:3000',
];
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

// ── Body parsing ────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ── Static files (uploads) ──────────────────────────────────
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ── Logging ─────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// ── Routes ──────────────────────────────────────────────────
app.use('/api/auth',         authRoutes);
app.use('/api/services',     serviceRoutes);
app.use('/api/employees',    employeeRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/products',     productRoutes);
app.use('/api/reviews',      reviewRoutes);
app.use('/api/stats',        statsRoutes);
app.use('/api/clients',      clientRoutes);

// ── Health check ────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok', env: process.env.NODE_ENV }));

// ── 404 ─────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ message: 'Route introuvable' }));

// ── Error handler ───────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Erreur serveur interne',
  });
});

app.listen(PORT, () => {
  console.log(`\n🌿 SPA LUXURY MANAGER API`);
  console.log(`   Mode: ${process.env.NODE_ENV}`);
  console.log(`   Port: ${PORT}`);
  console.log(`   URL : http://localhost:${PORT}/api\n`);
  emailSvc.verifyConnection();
});

module.exports = app;
