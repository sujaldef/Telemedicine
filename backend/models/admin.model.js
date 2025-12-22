import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  authId: { type: mongoose.Schema.Types.ObjectId, ref: "Auth", required: true },
  name: String,
  role: { type: String, enum: ["super_admin", "receptionist"], default: "receptionist" },
  organization: String,
}, { timestamps: true });

const Admin = mongoose.model("Admin", adminSchema);
export default Admin;
                