import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import propertyRoutes from './routes/property.js';
import leadRoutes from './routes/lead.js';
import adminRoutes from './routes/admin.js';
import uploadRoutes from './routes/upload.js';
import contactRoutes from './routes/contact.js';
import configRoutes from './routes/systemConfig.js';
import heroContentRoutes from './routes/heroContent.js';

dotenv.config();

const app = express();

// Middleware
app.use(compression());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use('/uploads', express.static('public/uploads', { maxAge: '1d' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/config', configRoutes);
app.use('/api/hero', heroContentRoutes);

app.get('/', (req, res) => {
    res.send('API is running');
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ message: 'API Route Not Found' });
});

// Database and Server
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hostelapp';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });
