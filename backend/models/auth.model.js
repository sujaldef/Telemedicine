import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  otp: { type: String },
  role: { type: String, enum: ["patient", "doctor", "pharmacist", "admin"], required: true },
  isVerified: { type: Boolean, default: false },
}, { timestamps: true });

const Auth = mongoose.model("Auth", authSchema);
export default Auth;
