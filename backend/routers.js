// // import express from 'express';


// // import { logger } from './middlewares/logger.js';
// // import morgan from 'morgan';
// // import cors from 'cors';
// // import dotenv from 'dotenv';
// // dotenv.config();
// // import mongoose from 'mongoose';
// // import { limiter } from './middlewares/rateLimiter.js';



// // import swaggerUi from 'swagger-ui-express';
// // import { swaggerSpec } from './utils/swagger.js';

// // import authRoutes from './ROUTES/auth.js'
// // import userRoutes from './ROUTES/user.js';
// // import postRoutes from './ROUTES/posts.js';
// // import adminRoutes from './ROUTES/admin.js'
// // import uploadRoutes from './ROUTES/upload.js'
// // import taskRoutes from './ROUTES/tasks.js'


// // import { notFound } from './middlewares/notFound.js';
// // import { errorHandler } from './middlewares/eroorHandler.js';


// // const app = express();
// // const PORT = process.env.PORT || 3000;

// // // Middleware
// // app.use(express.json());
// // app.use(limiter);

// // app.use(cors({
// //     origin: 'http://localhost:5173'
// // }));

// // if(process.env.NODE_ENV=="development"){
// //     app.use(morgan('dev'));
// // }
// // app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// // app.use(logger);

// // app.get("/api/health", (req, res) => {
// //     res.json({
// //         message: "system is working........."
// //     });
// // });

// // // Routes
// // app.use('/api/users', userRoutes);
// // app.use('/api/posts', postRoutes);
// // app.use('/api/auth', authRoutes);
// // app.use('/api/admin',adminRoutes);
// // app.use('/api/upload',uploadRoutes)
// // app.use('/api/tasks',taskRoutes);

// // // Error handling
// // app.use(notFound);
// // app.use(errorHandler);

// // // MongoDB connection
// // mongoose.connect(process.env.NODE_ENV =="development" ? process.env.MONGODB_URL_DEV : process.env.MONGODB_URL_PRO)
// //     .then(() => console.log("✅ MongoDB connected successfully"))
// //     .catch((err) => console.log("❌ MongoDB failed", err));

// // // Server
// // app.listen(PORT, () => {
// //     console.log(`Server is running on port: ${PORT}`);
// // });



// import express from 'express';

// import { logger } from './middlewares/logger.js';
// import morgan from 'morgan';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import { limiter } from './middlewares/rateLimiter.js';

// import swaggerUi from 'swagger-ui-express';
// import { swaggerSpec } from './utils/swagger.js';

// import authRoutes from './ROUTES/auth.js';
// import userRoutes from './ROUTES/user.js';
// import postRoutes from './ROUTES/posts.js';
// import adminRoutes from './ROUTES/admin.js';
// import uploadRoutes from './ROUTES/upload.js';
// import taskRoutes from './ROUTES/tasks.js';

// import { notFound } from './middlewares/notFound.js';
// import { errorHandler } from './middlewares/eroorHandler.js';

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 3000;

// // CORS - Connect React Frontend
// app.use(cors({
//     origin: ['http://localhost:5173'],
//     // methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
//     // credentials: true
// }));

// // Middleware
// app.use(express.json());
// app.use(limiter);

// if (process.env.NODE_ENV === 'development') {
//     app.use(morgan('dev'));
// }

// app.use(logger);

// // Swagger
// app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// // Health Check
// app.get('/api/health', (req, res) => {
//     res.json({
//         message: 'system is working.........'
//     });
// });

// // All Routes
// app.use('/api/users', userRoutes);
// app.use('/api/posts', postRoutes);
// app.use('/api/auth', authRoutes);
// app.use('/api/admin', adminRoutes);
// app.use('/api/upload', uploadRoutes);
// app.use('/api/tasks', taskRoutes);




// // Error Handling
// app.use(notFound);
// app.use(errorHandler);

// // MongoDB Connection
// mongoose.connect(
//     process.env.NODE_ENV === 'development'
//         ? process.env.MONGODB_URL_DEV
//         : process.env.MONGODB_URL_PRO
// )
// .then(() => console.log('MongoDB connected successfully'))
// .catch((err) => console.log('MongoDB failed', err));

// // Server
// app.listen(PORT, () => {
//     console.log(`Server is running on port: ${PORT}`);
// });


// -----------------------------------------------------------------------------------------------------------------------


import express from 'express';
import helmet from 'helmet';

import path from 'path';
import { fileURLToPath } from 'url';

// import adminRoutes from './routes/admin.js';
import adminRoutes from "./ROUTES/admin.js";
import authRoutes from './ROUTES/auth.js';
import tasksRoute from './ROUTES/tasks.js';
import uploadRoutes from './ROUTES/upload.js';
import userRoutes from './ROUTES/users.js';

import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import morgan from 'morgan';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFound } from './middlewares/notfound.js';

dotenv.config();

import swaggerUi from 'swagger-ui-express';
import { limiter } from './middlewares/rateLimiter.js';
import { swaggerSpec } from './utils/swagger.js';


const app = express();
const PORT = process.env.PORT || 5000


app.use(helmet())
app.use(express.json());


app.use(cors(
    {
        origin: ["http://localhost:5173", "https://dugsiiye.com"]
    }
))

app.use(limiter);


if (process.env.NODE_ENV == "development") {
    app.use(morgan('dev'))
}

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// routes middleware

// diiwan gelin routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/tasks', tasksRoute);

app.get('/api/health', (req, res) => {
    res.json("Server is working... 😊");
})



// Server fronted in Production

if (process.env.NODE_ENV === "production") {

    const __dirname = path.dirname(fileURLToPath(import.meta.url));

    app.use(express.static(path.join(__dirname, '../frontend/dist')));

    // Serve the frontend app

    app.get(/.*/, (req, res) => {
        res.send(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'));
    })
}



// last route-level middleware
app.use(notFound);

app.use(errorHandler);

// connect to mongodb

mongoose.connect(process.env.NODE_ENV == "development" ? process.env.MONGO_URI_DEV : process.env.MONGO_URI_PRO)
    .then(() => console.log("✅ MongoDB connected locally"))
    .catch((err) => console.log("❌ Connection err:", err))

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})