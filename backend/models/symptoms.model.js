 // import mongoose from "mongoose";

// const symptomsSchema = new mongoose.Schema({
//   patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
//   symptoms: [String],
//   predictedDisease: String,
//   aiSuggestion: String,
// }, { timestamps: true });

// const Symptoms = mongoose.model("Symptoms", symptomsSchema);
// export default Symptoms;

import mongoose from "mongoose";

const symptomSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    // Original input from patient
    inputType: {
      type: String,
      enum: ["text", "voice", "image"],
      default: "text",
    },
    rawInput: { type: String }, // text OR transcription from voice
    imageUrl: { type: String }, // if input was image

    // AI analysis
    symptoms: [String], // e.g., ["fever","cough"]
    predictedDisease: String, // AI predicted disease
    aiSuggestion: String, // summary, advice, home-care tips
    severity: {
      type: String,
      enum: ["low", "medium", "high", "extreme"],
      default: "low",
    },

    // Linking for downstream automation
    decision: {
      // optional: stores automated decision info
      action: {
        type: String,
        enum: ["low", "medium", "urgent"],
        default: "low",
      },
      doctorIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Doctor" }], // for medium severity
      urgentConsultId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UrgentConsult",
      },
      notes: String,
    },

    // Optional metadata
    location: {
      // patient city/state
      city: String,
      state: String,
      coords: { lat: Number, lng: Number },
    },
    processedAt: { type: Date }, // when AI processed it
  },
  { timestamps: true }
);

const Symptoms = mongoose.model("Symptoms", symptomSchema);

export default Symptoms;
