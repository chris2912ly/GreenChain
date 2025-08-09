import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  wallet: { type: String, required: true, unique: true },
  connected: { type: Boolean, default: true },
  connectedAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);