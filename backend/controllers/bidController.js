import Auction from "../models/auctionModel.js";
import Bid from "../models/bidModel.js";
export const placeBid=async(req,res)=>{
    try{
        const {auctionId,bidderName,amount}=req.body;
        const auction=await Auction.findById(auctionId);
        if (auction.status && auction.status !== "ACTIVE") {
            return res.status(400).json({ message: "Auction is not active" });
        }
        if(!auction){
            return res.status(404).json({message:"Auction not found"});
        }
        const now=new Date();
        // 1. Check if auction is already closed
        if(now>new Date(auction.forcedCloseTime)){
            return res.status(400).json({message:"Auction is already closed"});
        }
        //2. check normal close
        if(now>new Date(auction.bidCloseTime)){
            return res.status(400).json({message:"Bidding time is over"});
        }
        //3. check if bid is lower than current lowest bid
        if(auction.lowestBid!=null && amount>=auction.lowestBid){
            return res.status(400).json({message:"Bid must be lower than current lowest bid"});
        }
        //4. save bid
        const bid= await Bid.create({
            auctionId,
            supplierId: bidderName,
            amount
        });
        //5 update lowest bid and check for extension
        auction.lowestBid=amount;
        //6 Extension logic
        const timeLeft=(new Date(auction.bidCloseTime)-now)/(1000*60); // in seconds
        if(timeLeft<=auction.triggerWindow){
            let newCloseTime=new Date(new Date(auction.bidCloseTime).getTime()+auction.extensionTime*60*1000);
            // do not allow extension beyond forced close time
            let reason="Bid placed within trigger window, extending bid close time";
            if(newCloseTime>auction.forcedCloseTime){
                newCloseTime=auction.forcedCloseTime;
                reason="Extended but capped by forced close time";
            }
            auction.bidCloseTime=newCloseTime;
            // Log extension reason
            auction.activityLog.push({
                message:`Auction extended to ${newCloseTime.toISOString()} due to bid by ${bidderName}. Reason: ${reason  }`
            })


        }
        auction.activityLog.push({message:`New bid of ${amount} placed by ${bidderName}`});
        await auction.save();
        res.status(200).json({message:"Bid placed successfully",bid,updatedAuction:auction});


    }
    catch(error){
        console.error(error);
        res.status(500).json({message:"Error placing bid",error});


    }
}
export const getBidsByAuction=async(req,res)=>{
    try{
        const {auctionId}=req.params;
        const bids=await Bid.find({auctionId}).sort({amount:1}); // lowest bid first
        const rankedBids=bids.map((bid,index)=>({
            ...bid.toObject(),
            rank:`L${index+1}`
        }));
        res.status(200).json({bids: rankedBids});
    }
    catch(error){
        res.status(500).json({
            message:"Error fetching bids",
            error:error.message
        })
    }
}