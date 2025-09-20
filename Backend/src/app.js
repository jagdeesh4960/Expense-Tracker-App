// src/app.js
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import authRoutes from './routes/authRoutes.js';
import expenseRoutes from './routes/expensesRoutes.js';
import userRoutes from './routes/userRoutes.js';

import cookieParser from 'cookie-parser';
import cors from 'cors';
import morgan from 'morgan';
import passport from './services/passport.js';

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));
app.use(passport.initialize());


app.use(
  cors({
    origin:process.env.FRONTEND_URL,
    credentials: true,
  })
);

// Routes
app.use('/auth', authRoutes);
app.use('/expenses', expenseRoutes);
app.use('/user', userRoutes);

export default app;
