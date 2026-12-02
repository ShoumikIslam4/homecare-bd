import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  phone: { type: String, required: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ["customer", "provider", "admin", "super-admin"], default: "customer", index: true },
  avatar: { type: String, default: "" },
  isActive: { type: Boolean, default: true },
  resetToken: { type: String, default: "" },
  resetTokenExpiry: { type: Date },
}, { timestamps: true });

export default (((models.User as any) || model("User", s)) as any);
