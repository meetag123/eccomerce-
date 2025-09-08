import Razorpay from "razorpay";
import { app } from "./app.js";
import dotenv from "dotenv";
import mongoose from 'mongoose';
// import { conenctDB } from "./config/databse.js";
dotenv.config();

export const instance=new Razorpay({
    key_id:process.env.RAZORPAY_API_KEY,
    key_secret:process.env.RAZORPAY_API_SECRET,
})
mongoose.connect(process.env.MONGODB_URL, {
    dbName: "artwork"
}).then(() => console.log('database connected '))
    .catch((err) => console.error("mongodb error", err));
app.listen(process.env.PORT,()=>
    console.log(`server is running on port${process.env.PORT}`)
)

