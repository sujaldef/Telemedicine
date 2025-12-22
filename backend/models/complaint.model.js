import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
  raisedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Auth" },
  issueType: { type: String, enum: ["app", "hospital", "equipment", "other"] },
  description: String,
  status: { type: String, enum: ["open", "in_progress", "resolved"], default: "open" },
}, { timestamps: true });

const Complaint = mongoose.model("Complaint", complaintSchema);
export default Complaint;
