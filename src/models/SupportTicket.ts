import mongoose, { Schema, models, model } from "mongoose";
const s = new Schema({
  ticketNo: { type: String, required: true, unique: true },
  customerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  subject: { type: String, required: true },
  category: { type: String, required: true },
  status: { type: String, enum: ["open","in_progress","resolved","closed"], default: "open", index: true },
  assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

export default (((models.SupportTicket as any) || model("SupportTicket", s)) as any);
