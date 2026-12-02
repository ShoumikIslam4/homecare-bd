import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true, index: true },
  description: { type: String, default: "" },
  image: { type: String, default: "" },
  icon: { type: String, default: "Wrench" },
  isActive: { type: Boolean, default: true, index: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default (((models.ServiceCategory as any) || model("ServiceCategory", s)) as any);
