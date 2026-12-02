import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, default: "booking" },
  link: { type: String, default: "" },
  isRead: { type: Boolean, default: false },
}, { timestamps: true });

export default (((models.Notification as any) || model("Notification", s)) as any);
