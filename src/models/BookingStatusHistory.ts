import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  bookingId: { type: Schema.Types.ObjectId, ref: "Booking", required: true, index: true },
  status: { type: String, required: true },
  note: { type: String, default: "" },
  changedBy: { type: Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

export default (((models.BookingStatusHistory as any) || model("BookingStatusHistory", s)) as any);
