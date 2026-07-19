import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import goalRoutes from './routes/goalRoutes.js';
import roadmapRoutes from './routes/roadmapRoutes.js';
import companyRoutes from './routes/companyRoutes.js';
import studyPlanRoutes from './routes/studyPlanRoutes.js';
import resumeRoutes from './routes/resumeRoutes.js';
import codingProfileRoutes from './routes/codingProfileRoutes.js';
import mentorRoutes from './routes/mentorRoutes.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());

// Enable CORS
app.use(cors({
  origin: true, // Allows localhost:5173, 127.0.0.1:5173, etc.
  credentials: true
}));


// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/roadmap', roadmapRoutes);
app.use('/api/company-tracker', companyRoutes);
app.use('/api/study-planner', studyPlanRoutes);
app.use('/api/resume-analyzer', resumeRoutes);
app.use('/api/coding-profiles', codingProfileRoutes);
app.use('/api/mentor', mentorRoutes);







// Base route for testing
app.get('/', (req, res) => {
  res.json({ message: 'TechYatra Backend API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server Error', error: err.message });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
