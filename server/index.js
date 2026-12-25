import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import contactRoutes from './routes/contact.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json({ limit: '10kb' }));

// Routes
app.use('/api/contact', contactRoutes);

app.get('/', (req, res) => res.json({ message: 'Portfolio API running' }));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB connection error; contact submissions will still be emailed:', err));
} else {
  console.warn('MONGO_URI is not configured; contact submissions will not be saved to MongoDB.');
}
