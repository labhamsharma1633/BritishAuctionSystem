import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';    
import connectDB from './config/db.js';
dotenv.config();

import auctionRoutes from './routes/auctionRoutes.js';
import bidRoutes from './routes/bidRoutes.js';

const app=express();
// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/auctions',auctionRoutes);
app.use('/api/bids',bidRoutes);
//test route
app.get('/',(req,res)=>{
    res.send('Hello World!');
});
const PORT=process.env.PORT || 5000;
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
};
startServer();
