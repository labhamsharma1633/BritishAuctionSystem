import mongoose from 'mongoose';

const bidSchema = new mongoose.Schema({
  auctionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Auction',
    required: true
  },

  supplierId: {
    type: String,
    required: true
  },

  amount: {
    type: Number,
    required: true
  }

}, { timestamps: true });

export default mongoose.model('Bid', bidSchema);