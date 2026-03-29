import express from "express";
import { placeBid } from "../controllers/bidController.js";
import { getBidsByAuction } from "../controllers/bidController.js";
const router=express.Router(); // ✅ correct

router.post('/place',placeBid);
router.get('/:auctionId',getBidsByAuction);
export default router;