import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  nidNumber: { type: String, default: "" },
  nidVerified: { type: Boolean, default: false },
  isVerified: { type: Boolean, default: false, index: true },
  isActive: { type: Boolean, default: true },
  categories: [{ type: Schema.Types.ObjectId, ref: "ServiceCategory" }],
  experienceYears: { type: Number, default: 0 },
  skills: [{ type: String }],
  serviceAreas: [{ type: String }],
  address: { type: String, default: "" },
  bankAccount: { type: String, default: "" },
  mobileBanking: { type: String, default: "" },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  completedJobs: { type: Number, default: 0 },
  totalEarnings: { type: Number, default: 0 },
  available: { type: Boolean, default: true },
  photo: { type: String, default: "" },
}, { timestamps: true });

export default (((models.ProviderProfile as any) || model("ProviderProfile", s)) as any);
