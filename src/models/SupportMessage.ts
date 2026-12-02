import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  ticketId: { type: Schema.Types.ObjectId, ref: "SupportTicket", required: true, index: true },
  senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  senderRole: { type: String, default: "customer" },
  message: { type: String, required: true },
}, { timestamps: true });

export default (((models.SupportMessage as any) || model("SupportMessage", s)) as any);
