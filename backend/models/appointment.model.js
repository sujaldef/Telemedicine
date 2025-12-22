import mongoose from "mongoose";

// const appointmentSchema = new mongoose.Schema({
//   patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
//   doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
//   date: Date,
//   time: String,
//   status: { type: String, enum: ["pending", "approved", "completed"], default: "pending" },
// }, { timestamps: true });

// const Appointment = mongoose.model("Appointment", appointmentSchema);
// export default Appointment;

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },
    // summaryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Symptoms' },

    scheduledDate: { type: Date, required: true },
    scheduledTime: { type: String, required: true }, // "14:30"
    duration: { type: Number, default: 30 }, // minutes

    mode: {
      type: String,
      enum: ["online", "offline"],
      required: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "rescheduled",
        "completed",
        "cancelled",
        "no-show",
      ],
      default: "pending",
    },
    //future if we used payment
    payment: {
      doctorFee: Number,
      platformFee: Number,
      totalAmount: Number,
      status: {
        type: String,
        enum: ["pending", "paid", "refunded"],
        default: "pending",
      },
      transactionId: String,
      paidAt: Date,
    },
    //future abhi to wo direct video calls kr lege
    meetingDetails: {
      roomId: String, // for video calls
      joinLink: String,
      password: String,
    },

    notes: String, // patient notes
    // prescription: { type: ObjectId, ref: 'Prescription' },

    cancellation: {
      cancelledBy: { type: String, enum: ["patient", "doctor", "system"] },
      reason: String,
      cancelledAt: Date,
    },

    reminders: {
      sent24Hours: { type: Boolean, default: false },
      sent1Hour: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;
