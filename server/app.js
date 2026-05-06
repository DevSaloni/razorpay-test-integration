import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Razorpay from "razorpay";
import paymentRoutes from "./routes/paymentRoutes.js";

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api",paymentRoutes);


app.get("/api/getkey", (req,res)=>{
  res.status(200).json({key:process.env.RAZORPAY_API_KEY});
});


const PORT = process.env.PORT || 2027;

//razorpay instance
export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET,
});

// Database connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Database connected Successfully"))
  .catch((err) => console.log("DB Error", err));

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});