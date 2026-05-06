import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import analysisRoutes from './routes/analysis.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 1. SECURITY HEADERS
// Helmet sets various HTTP headers to help protect your app from well-known web vulnerabilities.
app.use(helmet());

// 2. CORS RESTRICTION
// Replace '*' with your actual frontend URL when deploying (e.g., 'https://sylvascan.vercel.app')
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL 
    : ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
};
app.use(cors(corsOptions));

// 3. RATE LIMITING
// Limits each IP to 20 requests per 15 minutes to prevent DDoS and API quota exhaustion.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // Limit each IP to 20 requests per windowMs
  message: { error: 'Too many requests from this IP, please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply rate limiter specifically to the analysis route
app.use('/api/analysis', limiter);

// Regular middleware
app.use(express.json({ limit: '10kb' })); // Limit body size to prevent payload too large attacks

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'SylvaScan API is secure and running' });
});

app.use('/api/analysis', analysisRoutes);

// 4. SECURE ERROR HANDLING
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  
  // Never leak the full error stack trace in production!
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'production' ? 'Something went wrong.' : err.message
  });
});

app.listen(PORT, () => {
  console.log(`🌱 SylvaScan Secure API running on port ${PORT}`);
});