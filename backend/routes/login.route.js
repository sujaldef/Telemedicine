// routes/login.route.js
import express from "express";
import loginController from "../controllers/Auth/login.controller.js";
import verifyOtpController from "../controllers/Auth/verifyOtp.controller.js";

const router = express.Router();

router.post("/login", loginController);       // Send OTP
router.post("/verify-otp", verifyOtpController); // Verify OTP

export default router;
