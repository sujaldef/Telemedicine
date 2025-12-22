import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  otp: { type: String},
  role:{type:String,required:true},
  otpExpiry:{type:String},
  createdAt: { type: Date, default: Date.now }
});

const User=mongoose.model("User", userSchema,"User");
export default User;
