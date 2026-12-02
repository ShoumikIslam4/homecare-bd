import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  categoryId: { type: Schema.Types.ObjectId, ref: "ServiceCategory", required: true, index: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number },
  pricingType: { type: String, enum: ["fixed", "variable"], default: "fixed" },
  durationMinutes: { type: Number, default: 60 },
  images: [{ type: String }],
  inclusions: [{ type: String }],
  additionalCharges: [{ label: String, amount: Number }],
  locations: [{ type: String }],
  requirements: { type: String, default: "" },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  bookingCount: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true, index: true },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });
s.index({ title: 'text', description: 'text' });
export default (((models.Service as any) || model("Service", s)) as any);
