import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  authId: { type: mongoose.Schema.Types.ObjectId, ref: "Auth", required: true },
  name: String,
  email: String,
  age: String,
  bloodType: String,
  allergies: String,
  emergencyContact: String,
}, { timestamps: true });

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
