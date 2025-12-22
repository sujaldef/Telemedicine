import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

 const sendOtp = async (phoneNumber, otp) => {
  try {
    const message = await client.messages.create({
      body: `Your Medisetu OTP is ${otp}. It will expire in 5 minutes.`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: `+91${phoneNumber}`, // assuming India; adjust country code as needed
    });

    console.log(` OTP sent successfully to ${phoneNumber}`);
    return true;
  } catch (error) {
    console.error(" Error sending OTP:", error.message);
    return false;
  }
};

export default sendOtp