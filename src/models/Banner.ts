import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
  image: { type: String, default: "" },
  link: { type: String, default: "" },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default (((models.Banner as any) || model("Banner", s)) as any);
