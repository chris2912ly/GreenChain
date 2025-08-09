import mongoose, { Schema, Document } from 'mongoose';

export interface IDonation extends Document {
  walletAddress: string;
  amount: number;
  timestamp: Date;
  treeType?: string;
  txhash?: string;
  message?: string;
  planted?: boolean;
}

const DonationSchema: Schema = new Schema({
  walletAddress: {
    type: String,
    required: true,
    index: true,
  },
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  treeType: {
    type: String,
  },
  txhash: {
    type: String,
    unique: true,
    sparse: true,
  },
  message: {
    type: String,
    maxlength: 280,
  },
  planted: {
    type: Boolean,
    default: false,
  },
});

export default mongoose.model<IDonation>('Donation', DonationSchema);