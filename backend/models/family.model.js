import mongoose from "mongoose";

const familySchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient", // must match your patient model name
      required: true,
    },
    members: [
      {
        name: { type: String, required: true },
        relation: {
          type: String,
          enum: [
            "Father",
            "Mother",
            "Spouse",
            "Son",
            "Daughter",
            "Brother",
            "Sister",
            "Other",
          ],
          required: true,
        },
        date_of_birth: { type: Date },
        gender: { type: String, enum: ["Male", "Female", "Other"] },

        // optional medical info (uncomment if needed)
        // blood_type: { type: String },
        // allergies: { type: String },

        medicalHistory: [
          {
            disease: { type: String },
            dateDiagnosed: { type: Date },
            doctor: {
              type: mongoose.Schema.Types.ObjectId,
              ref: "Doctor",
            },
            prescriptions: [{ type: String }],
          },
        ],
      },
    ],
  },
  { timestamps: true }
);

const Family = mongoose.model("Family", familySchema);
export default Family;
