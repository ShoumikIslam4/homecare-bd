import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  bookingId: { type: Schema.Types.ObjectId, ref: "Booking", required: true, unique: true, index: true },
  serviceId: { type: Schema.Types.ObjectId, ref: "Service", required: true, index: true },
  providerId: { type: Schema.Types.ObjectId, ref: "User" },
  customerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  customerName: { type: String, default: "" },
  rating: { type: Number, required: true, min: 1, max: 5 },
  serviceRating: { type: Number, min: 1, max: 5 },
  providerRating: { type: Number, min: 1, max: 5 },
  comment: { type: String, required: true },
  images: [{ type: String }],
  isApproved: { type: Boolean, default: true },
}, { timestamps: true });

export default (((models.Review as any) || model("Review", s)) as any);
