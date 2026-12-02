import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  code: { type: String, required: true, unique: true, uppercase: true, index: true },
  type: { type: String, enum: ["percentage","fixed"], required: true },
  value: { type: Number, required: true, min: 0 },
  minOrder: { type: Number, default: 0 },
  maxDiscount: { type: Number },
  usageLimit: { type: Number },
  usedCount: { type: Number, default: 0 },
  perCustomerLimit: { type: Number, default: 1 },
  startDate: { type: Date },
  expiryDate: { type: Date },
  applicableServices: [{ type: Schema.Types.ObjectId, ref: "Service" }],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default (((models.Coupon as any) || model("Coupon", s)) as any);
