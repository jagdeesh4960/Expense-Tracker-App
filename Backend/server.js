import dotenv from 'dotenv';
dotenv.config();
import { createServer } from 'http';
import connectDB from './src/config/db.js';
import app from './src/app.js';

connectDB();
const httpServer = createServer(app);
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

