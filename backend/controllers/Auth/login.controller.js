
import Auth from "../../models/auth.model.js";
import sendOtp from "../../utils/sendOtp.js";

const loginController = async (req, res) => {
  try {
    const { phoneNumber, role } = req.body;

    // Basic validations
    if (!phoneNumber || !role) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if phone number has exactly 10 digits
    if (!/^\d{10}$/.test(phoneNumber)) {
      return res.status(400).json({
        success: false,
        message: "Phone number must contain exactly 10 digits",
      });
    }

    // Check if user exists
    let user = await Auth.findOne({ phoneNumber });

    // If not exists, create a new user with phone and role
    if (!user) {
      user = await Auth.create({ phoneNumber, role });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);
    const expiry = new Date(Date.now() + 5 * 60 * 1000); // expires in 5 minutes

    // Save OTP and expiry to DB
    user.otp = otp;
    user.otpExpiry = expiry;
    await user.save();

    // Send OTP via Twilio or other service
    const sent = await sendOtp(phoneNumber, otp);

    if (sent) {
      return res.status(200).json({
        success: true,
        message: "OTP sent successfully",
      });
    } else {
      return res.status(500).json({
        success: false,
        message: "Failed to send OTP. Please try again.",
      });
    }
  } catch (error) {
    console.error("❌ Error in Login Controller:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export default loginController;
