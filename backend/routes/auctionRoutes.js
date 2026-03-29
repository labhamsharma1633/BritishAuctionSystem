import express from "express";

const router = express.Router(); // ✅ correct

import { createAuction,getAuctionById,getAllAuctions } from "../controllers/auctionController.js";

// Create a new auction
router.post("/create", createAuction);
router.get('/:id',getAuctionById);
router.get('/',getAllAuctions);
export default router;