import express from 'express';


import { logger } from './middlewares/logger.js';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { limiter } from './middlewares/rateLimiter.js';



import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './utils/swagger.js';

import authRoutes from './ROUTES/auth.js'
import userRoutes from './ROUTES/user.js';
import postRoutes from './ROUTES/posts.js';
import adminRoutes from './ROUTES/admin.js'
import uploadRoutes from './ROUTES/upload.js'
import taskRoutes from './ROUTES/tasks.js'


import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/eroorHandler.js';


const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(limiter);
app.use(cors({
    origin: 'http://localhost:5173'
}));

if(process.env.NODE_ENV=="development"){
    app.use(morgan('dev'));
}
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(logger);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to BASIC API"
    });
});

// Routes
app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/auth', authRoutes);
app.use('/admin',adminRoutes);
app.use('/upload',uploadRoutes)
app.use('/tasks',taskRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// MongoDB connection
mongoose.connect(process.env.NODE_ENV =="development" ? process.env.MONGODB_URL_DEV : process.env.MONGODB_URL_PRO)
    .then(() => console.log("✅ MongoDB connected successfully"))
    .catch((err) => console.log("❌ MongoDB failed", err));

// Server
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});
