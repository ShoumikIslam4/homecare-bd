import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  bookingId: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
  paymentId: { type: Schema.Types.ObjectId, ref: "Payment" },
  customerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  amount: { type: Number, required: true },
  reason: { type: String, default: "" },
  status: { type: String, enum: ["requested","approved","processed","rejected"], default: "requested", index: true },
}, { timestamps: true });

export default (((models.Refund as any) || model("Refund", s)) as any);
