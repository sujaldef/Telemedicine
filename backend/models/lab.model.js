

import mongoose from "mongoose";

const labSchema = new mongoose.Schema({
  labName: {
    type: String,
    required: true,
    trim: true,
  },
  licenseNumber: {
    type: String,
    required: true,
    unique: true, // each lab has a unique license/registration number
  },
  // 🗺️ GeoJSON location
  location: {
    type: {
      type: String,
      enum: ["Point"], // GeoJSON format
      default: "Point",
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
    },
  },
  testsAvailable: {
    type: [String], // example: ["CBC", "Thyroid", "Blood Sugar"]
    required: true,
  },
  verified: {
    type: Boolean,
    default: false, // will be true only after admin approval
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// 🧭 Add 2dsphere index (VERY IMPORTANT for geolocation queries)
labSchema.index({ location: "2dsphere" });


const Lab= mongoose.model("Lab", labSchema);
export default Lab;
