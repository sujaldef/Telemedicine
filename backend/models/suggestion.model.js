import mongoose from "mongoose";

const suggestionSchema = new mongoose.Schema({
  fromId: { type: mongoose.Schema.Types.ObjectId, ref: "Auth" },
  role: { type: String, enum: ["doctor", "pharmacist"] },
  message: String,
  visibleToAdmin: { type: Boolean, default: true },
}, { timestamps: true });

const Suggestion = mongoose.model("Suggestion", suggestionSchema);
export default Suggestion;
