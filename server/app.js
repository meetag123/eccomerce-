import express from 'express';
import {config} from 'dotenv'
import PaymentRoute from './routes/PaymentRoutes.js';
import cors from 'cors'
config({path:'./config/config.env' })
export const app=express(); 

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use('/api',PaymentRoute)
app.get('/api/getkey',(req,res)=>
{
    res.status(200).json({
        key:process.env.RAZORPAY_API_KEY,
    })
})