 import Auth from "../../models/auth.model.js";
import Patient from "../../models/patient.model.js";
import generateToken from "../../utils/generateToken.js";

const verifyOtpController = async (req, res) => {
  const { phoneNumber, otp } = req.body;
  const user = await Auth.findOne({ phoneNumber });
  if (!user) return res.status(404).json({ message: "User not found" });

  if (user.otp !== otp || user.otpExpiry < new Date())
    return res.status(400).json({ message: "Invalid or expired OTP" });

  user.otp = null;
  user.otpExpiry = null;
  await user.save();




//yha pr apni user ki id ko sb ke modal me daal de rhe hi jiske linking ho jyega auth modal ki aur bki saare modals ki 

  let roleData;
  switch (user.role) {
    case "patient":
      roleData = await Patient.findOne({ authId: user._id });
      if (!roleData) roleData = await Patient.create({ authId: user._id });
      break;
    case "doctor":
      roleData = await Doctor.findOne({ authId: user._id });
      if (!roleData) roleData = await Doctor.create({ authId: user._id });
      break;
    case "admin":
      roleData = await Admin.findOne({ authId: user._id });
      if (!roleData) roleData = await Admin.create({ authId: user._id });
      break;
    case "pharmacist":
      roleData = await Pharmacist.findOne({ authId: user._id });
      if (!roleData) roleData = await Pharmacist.create({ authId: user._id });
      break;
  }

  const token = generateToken(user._id, user.role);

  res.status(200).json({
    success: true,
    message: "OTP verified successfully",
    token,
    user: {
      id: user._id,
      role: user.role,
      roleId: roleData._id, // patientId / doctorId / adminId
      phoneNumber: user.phoneNumber,
    },
  });
};

export default verifyOtpController;