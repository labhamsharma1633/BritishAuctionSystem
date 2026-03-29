import Auction from "../models/auctionModel.js";
export const createAuction=async(req,res)=>{
    try{
        const {name,startTime,bidCloseTime,forcedCloseTime,triggerWindow,extensionTime}=req.body;
        if(new Date(forcedCloseTime)<=new Date(bidCloseTime)){
            return res.status(400).json({message:"Forced close time must be after bid close time"});
        }
        const auction=new Auction({
            name,
            startTime,
            bidCloseTime,
            forcedCloseTime,
            triggerWindow,
            extensionTime
        });
        await auction.save();
        res.status(201).json({message:"Auction created successfully",auction});
    }catch(error){
        res.status(500).json({message:"Error creating auction",error});
    }
};
export const getAuctionById=async(req,res)=>{
    try{
        const {id}=req.params;
        const auction=await Auction.findById(id);
        if(!auction){
            return res.status(404).json({message:"Auction not found"});
        }
        const now=new Date();
        // Status Logic
        if(now>new Date(auction.forcedCloseTime)){
            auction.status="FORCED_CLOSED";

        }
        else if(now>new Date(auction.bidCloseTime)){
            auction.status="CLOSED";
        }
        else{
            auction.status="ACTIVE";
        }
        await auction.save();
        res.status(200).json({auction});

    }
    catch(error){
        res.status(500).json({message:"Error fetching auction",error});

    }
}
export const getAllAuctions=async(req,res)=>{
    try{
        const auctions=await Auction.find().sort({createdAt:-1});
        res.status(200).json({auctions});
    }
    catch(error){
        res.status(500).json({message:"Error fetching auctions",error});
    }
}