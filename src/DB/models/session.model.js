import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  token: { type: String, required: true },
  deviceFingerprint: { type: String, required: true }, 
  deviceInfo: { type: String },
  createdAt: { type: Date, default: Date.now, expires: "1d" }
});

export const SessionModel = mongoose.model("Session", sessionSchema);
