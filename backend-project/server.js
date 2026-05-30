import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
//import visitorRoutes from './routes/visitors.js';
import reportRoutes from './routes/reportRoutes.js';


const app = express();
const PORT = 5000;

app.use(cors({ origin: 'http://localhost:5173', 
  credentials: true }));
app.use(express.json());

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
//app.use('/api/visitors', visitorRoutes);
app.use('/api/reports', reportRoutes);

async function start() {
  const uri = 'mongodb://127.0.0.1:27017/Rugoma_Global_Technologies_Ltd';
 

  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
