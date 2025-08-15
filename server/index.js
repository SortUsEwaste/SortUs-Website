import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet'
dotenv.config();

import { initializeFirebaseAdmin } from './config/firebase.js';
import { connectToDatabase } from './config/database.js';
import { errorHandler } from './middlewares/errorHandler.js';
import authRoutes from './routes/auth.routes.js';
import cartRoutes from "./routes/cart.routes.js";
import userRoutes from './routes/user.routes.js';
import orderRoutes from "./routes/order.routes.js";
import productRoutes from './routes/product.routes.js';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = process.env.PORT || 8000;

const corsOptions = {
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  exposedHeaders: ['Content-Type', 'Authorization'],
  preflightContinue: true
};

app.use(
  helmet({
    crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
  })
);
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));

app.use(cors(corsOptions));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use("/api/cart", cartRoutes);
app.use('/api/users', userRoutes);
app.use('/api/product', productRoutes);
app.use("/api/orders", orderRoutes);
app.use(errorHandler);

const StartConnection = async () => {
  app.listen(PORT, async () => {
    initializeFirebaseAdmin();
    await connectToDatabase();
    console.log("[STATUS - 200] - Server Is In Your Service..")
  });
}

StartConnection();