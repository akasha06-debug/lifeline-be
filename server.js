require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const developmentOrigins = process.env.NODE_ENV === 'production' ? [] : [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174'
];
const allowedOrigins = [process.env.CLIENT_URL, ...developmentOrigins].filter(Boolean);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '1mb' }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/emergency', require('./routes/incidentRoutes'));
app.use('/api/emergencies', require('./routes/emergencyRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/contacts', require('./routes/contactRoutes'));
app.use('/api/safety', require('./routes/safetyRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await connectDB();
  } catch (error) {
    console.warn(`MongoDB unavailable: ${error.message}`);
  }
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`LifeLine API listening on port ${port}`));
}
start();
