import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import conncetDB from './config/db.js';
import productRoutes from './routes/productRoutes.js'
import authRoutes from './routes/authRoutes.js'

dotenv.config();

const app = express();
conncetDB()
app.use(cors())
app.use(express.json());

app.use("/api/products",productRoutes);
app.use("/api/auth",authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})