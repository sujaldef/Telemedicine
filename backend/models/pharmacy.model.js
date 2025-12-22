import mongoose from "mongoose";
const pharmacySchema = new mongoose.Schema(
  {
    // Linked with Auth model (for login)
    authId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Auth",
    },

    // Basic pharmacy details
    pharmacyName: {
      type: String,
      required: true,
    },
    ownerName: {
      type: String,
    },
    email: {
      type: String,
    },
    location: {
      type: String,
      required: true,
    },
    contactNumber: {
      type: String,
      required: true,
    },

    // Legal and verification details
    licenseNumber: {
      type: String,
      required: true,
    },
    documentUrl: {
      type: String, // stored in Cloudinary
    },

    // Connection with Admin/Super Admin
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin", // who verified or approved
      default: null,
    },

    verified: {
      type: Boolean,
      default: false,
    },

    // For analytics / system logs
    totalOrders: {
      type: Number,
      default: 0,
    },
    totalMedicines: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Pharmacy = mongoose.model("Pharmacy", pharmacySchema);
export default Pharmacy;
