import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  bookingId: { type: Schema.Types.ObjectId, ref: "Booking", required: true, index: true },
  customerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  providerId: { type: Schema.Types.ObjectId, ref: "User" },
  amount: { type: Number, required: true },
  method: { type: String, enum: ["cash","bkash","nagad","rocket","card"], required: true },
  status: { type: String, enum: ["pending","gateway_pending","paid","failed","refunded"], default: "pending", index: true },
  transactionId: { type: String, unique: true, sparse: true },
  gatewayRef: { type: String, default: "" },
}, { timestamps: true });

export default (((models.Payment as any) || model("Payment", s)) as any);
