import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

import usersRouter from './routes/users.js';
import listingsRouter from './routes/listings.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// DB connection
connectDB();

// Routes
app.use("/api/users", usersRouter);
app.use("/api/listings", listingsRouter);

// Default route
app.get("/", (req, res) => res.send("API is running"));

const port = process.env.PORT || (5008, "0.0.0.0");
app.listen(port, () => console.log(`Server running on port ${port}`));
