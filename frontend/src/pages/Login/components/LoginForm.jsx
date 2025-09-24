import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import welcomeImage from "../../../assets/welcome1.jpg";

const LoginForm = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState("phone");
  const [role, setRole] = useState("Patient");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const roles = ["Patient", "Doctor", "Admin", "Pharmacist"];

  const handleSendOtp = (e) => {
    e.preventDefault();
    console.log(`Sending OTP to ${phone} for role ${role}`);
    setStep("otp");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log(`Verifying OTP ${otp} and logging in...`);
    navigate(`/${role.toLowerCase()}/dashboard`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[var(--background-main)] font-sans">
      {/* Main Login Card */}
      <div className="relative w-full max-w-md m-4 bg-[var(--background-card)] rounded-2xl shadow-xl overflow-hidden">
        {/* Header Image */}
        <div className="h-40 bg-cover bg-center" style={{ backgroundImage: `url(${welcomeImage})` }}>
          <div className="h-full bg-[var(--primary-color)]/50 flex items-center justify-center">
            <div className="text-center text-[var(--primary-text-color)]">
              <h1 className="text-4xl font-bold font-display tracking-tight">MediSetu</h1>
              <p className="text-sm mt-2">Bridging the Gap to Rural Healthcare</p>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-dark)]">Welcome Back</h2>
          <p className="text-[var(--text-medium)] mt-1 mb-6">Select your role and sign in to continue.</p>

          {/* Role Selector */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-[var(--text-medium)] mb-2">I am a...</p>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[var(--primary-color-light)]">
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`w-full py-2 text-sm font-semibold rounded-md transition-all duration-300 ${
                    role === r
                      ? "bg-[var(--primary-color)] text-[var(--primary-text-color)] shadow-md"
                      : "bg-transparent text-[var(--text-medium)] hover:bg-[var(--primary-color-light)]/50"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Phone Number Form */}
          {step === "phone" ? (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[var(--text-medium)] mb-1">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3" aria-hidden="true">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-[var(--text-light)]"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your mobile number"
                    required
                    aria-describedby="phone-description"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-shadow"
                  />
                </div>
                <p id="phone-description" className="text-xs text-[var(--text-light)] mt-1">
                  We'll send a verification code to this number.
                </p>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg font-semibold text-[var(--primary-text-color)] bg-[var(--primary-color)] hover:bg-[var(--primary-color)]/90 transition-opacity shadow-lg"
              >
                Send OTP
              </button>
            </form>
          ) : (
            // OTP Verification Form
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-[var(--text-medium)] mb-1">
                  Enter OTP
                </label>
                <p className="text-xs text-[var(--text-light)] mb-2">
                  An OTP has been sent to {phone}.
                  <button
                    type="button"
                    onClick={() => setStep("phone")}
                    className="ml-1 font-semibold text-[var(--primary-color)] hover:underline"
                  >
                    Change Number
                  </button>
                </p>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3" aria-hidden="true">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-[var(--text-light)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 11c0 3.517-1.009 6.786-2.67 9.342M12 11c.631-1.092 1.4-2.274 2.222-3.485C16.54 4.58 18.9 2 22 2c-1.39.243-2.67.92-3.8 1.902C17.032 4.97 16 6.318 16 8c0 2.21 1.79 4 4 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-1a4 4 0 01-4-4zM4 11c0 3.517-1.009 6.786-2.67 9.342M4 11c.631-1.092 1.4-2.274 2.222-3.485C8.54 4.58 10.9 2 14 2c-1.39.243-2.67.92-3.8 1.902C9.032 4.97 8 6.318 8 8c0 2.21 1.79 4 4 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-1a4 4 0 01-4-4z"
                      />
                    </svg>
                  </span>
                  <input
                    id="otp"
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="6-digit code"
                    required
                    maxLength="6"
                    aria-describedby="otp-description"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-shadow tracking-[.5em] text-center"
                  />
                </div>
                <p id="otp-description" className="text-xs text-[var(--text-light)] mt-1">
                  Enter the 6-digit code sent to your phone.
                </p>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg font-semibold text-[var(--primary-text-color)] bg-[var(--primary-color)] hover:bg-[var(--primary-color)]/90 transition-opacity shadow-lg"
              >
                Verify & Login
              </button>
            </form>
          )}

          <p className="text-xs text-center text-[var(--text-light)] mt-6">
            By continuing, you agree to our{" "}
            <a href="#" className="underline text-[var(--text-medium)] hover:text-[var(--primary-color)]">
              Terms of Service
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;