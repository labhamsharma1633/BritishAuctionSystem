import mongoose from "mongoose";
const auctionSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    startTime:{
        type:Date,
        required:true
    },
    bidCloseTime:{
        type:Date,
        required:true
    },
    forcedCloseTime:{
        type:Date,
        required:true
    },
    triggerWindow:{
        type:Number,
        required:true
    },
    extensionTime:{
        type:Number,
        required:true
    },
    lowestBid:{
        type:Number,
        default:Infinity
    },
    status:{
        type:String,
        enum:['ACTIVE','CLOSED','FORCED_CLOSED'],
        default:'ACTIVE'
    },
    activityLog:[
        {
            message:String,
            time:{
                type:Date,
                default:Date.now
            }
        }
    ]
},{timestamps:true});


const Auction=mongoose.model("Auction",auctionSchema);
export default Auction;