import mongoose from "mongoose";

const medicineHistorySchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient" },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
  medicines: [String],
  date: Date,
}, { timestamps: true });

const MedicineHistory = mongoose.model("MedicineHistory", medicineHistorySchema);
export default MedicineHistory;
