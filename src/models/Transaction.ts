import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  type: { type: String, enum: ["payment","refund","payout","commission"], required: true },
  bookingId: { type: Schema.Types.ObjectId, ref: "Booking" },
  userId: { type: Schema.Types.ObjectId, ref: "User" },
  amount: { type: Number, required: true },
  commission: { type: Number, default: 0 },
  status: { type: String, default: "completed" },
  reference: { type: String, default: "" },
}, { timestamps: true });

export default (((models.Transaction as any) || model("Transaction", s)) as any);
