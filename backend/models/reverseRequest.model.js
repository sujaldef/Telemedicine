import mongoose from "mongoose";

const reverseRequestSchema = new mongoose.Schema({
  pharmacistId: { type: mongoose.Schema.Types.ObjectId, ref: "Pharmacy" },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
  medicineNames: [String],
  reason: String,
}, { timestamps: true });

const ReverseRequest = mongoose.model("ReverseRequest", reverseRequestSchema);
export default ReverseRequest;
