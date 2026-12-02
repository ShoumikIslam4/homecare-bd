import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  bookingNo: { type: String, required: true, unique: true, index: true },
  customerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  providerId: { type: Schema.Types.ObjectId, ref: "User", index: true },
  providerProfileId: { type: Schema.Types.ObjectId, ref: "ProviderProfile" },
  serviceId: { type: Schema.Types.ObjectId, ref: "Service", required: true, index: true },
  serviceTitle: { type: String, required: true },
  date: { type: String, required: true },
  timeSlot: { type: String, required: true },
  address: { label: String, street: String, area: String, city: String },
  instructions: { type: String, default: "" },
  status: { type: String, enum: ["pending","confirmed","assigned","accepted","on_the_way","in_progress","completed","cancelled","rejected"], default: "pending", index: true },
  subtotal: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  total: { type: Number, required: true },
  couponCode: { type: String, default: "" },
  paymentMethod: { type: String, enum: ["cash","bkash","nagad","rocket","card"], required: true },
  rejectReason: { type: String, default: "" },
  cancelReason: { type: String, default: "" },
}, { timestamps: true });
s.index({ providerId: 1, date: 1, timeSlot: 1 }, { unique: false });
export default (((models.Booking as any) || model("Booking", s)) as any);
