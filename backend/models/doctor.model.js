import mongoose from "mongoose";

// const doctorSchema = new mongoose.Schema({
//   authId: { type: mongoose.Schema.Types.ObjectId, ref: "Auth", required: true },
//   name: String,
//   specialization: String,
//   experience: String,
//   hospitalName: String,
//   availability: String,
//   approvalStatus: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
// }, { timestamps: true });

// const Doctor = mongoose.model("Doctor", doctorSchema);
// export default Doctor;

// models/Doctor.js
const doctorSchema = new mongoose.Schema(
  {
    authId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Auth",
      required: true,
    },
    specialization: [
      {
        type: String,
        enum: [
          "general physician",
          "pulmonologist",
          "cardiologist",
          "dermatologist",
        ], //option man se diye hi  option ke mtlb specializtion.js file me check kr lena
        required: true,
      },
    ],
    qualification: { type: String, required: true },
    experience: { type: Number, required: true },
    consultationFee: { type: Number, required: true },
    hospitalName: String,
    location: {
      area: String,
      city: String,
      coordinates: { type: [Number], index: "2dsphere" }, // [lng, lat]
    },
    availability: {
      timezone: { type: String, default: "Asia/Kolkata" },
      slots: [
        {
          dayOfWeek: { type: Number, min: 0, max: 6 }, // 0=Sunday
          startTime: String, // "09:00"
          endTime: String, // "17:00"
          slotDuration: { type: Number, default: 30 }, // minutes
        },
      ],
      blockedDates: [Date], // holidays, leaves
      blockedSlots: [
        {
          date: Date,
          time: String,
        },
      ],
    },
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    acceptsOnline: { type: Boolean, default: true },
    acceptsOffline: { type: Boolean, default: true },
    approvalStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);



const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;
