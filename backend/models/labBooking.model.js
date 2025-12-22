// import mongoose from "mongoose";

// const labBookingSchema = new mongoose.Schema({
//   patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
//   testName: String,
//   labName: String,
//   date: Date,
//   resultUrl: String,
// }, { timestamps: true });

// const LabBooking = mongoose.model("LabBooking", labBookingSchema);
// export default LabBooking;
import mongoose from "mongoose";

const labBookingSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  labId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Lab",
    required: true,
  },
  testName: { type: String, required: true },
  collectionType: {
    type: String,
    enum: ["Home Sample", "Visit Lab"],
    required: true,
  },
  date: { type: Date, required: true },
  reportUrl: { type: String },
  status: {
    type: String,
    enum: ["pending", "accepted", "processing", "completed", "cancelled"],
    default: "pending",
  },
  createdAt: { type: Date, default: Date.now },
});

const labBooking= mongoose.model("LabBooking", labBookingSchema);
export default labBooking;
