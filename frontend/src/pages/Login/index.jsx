import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoKeypadOutline, IoPhonePortraitOutline } from "react-icons/io5";

// --- Main Login Page Component ---
const Login = () => {
  const navigate = useNavigate();

  // State to manage the login flow (phone input vs. OTP input)
  const [step, setStep] = useState('phone'); // 'phone' or 'otp'
  
  // State for user role and form inputs
  const [role, setRole] = useState('Patient');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  // Role data for the selector buttons
  const roles = ['Patient', 'Doctor', 'Admin', 'Pharmacist'];

  const handleSendOtp = (e) => {
    e.preventDefault();
    console.log(`Sending OTP to ${phone} for role ${role}`);
    setStep('otp'); // Move to the next step
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log(`Verifying OTP ${otp} and logging in...`);
    // Navigate to the correct dashboard based on the selected role
    navigate(`/${role.toLowerCase()}/dashboard`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--background-main)] p-4 font-sans">
      
      {/* --- Login Card --- */}
      <div className="w-full max-w-sm bg-[var(--background-card)] p-8 rounded-2xl shadow-xl">
        
        {/* Header/Branding */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-[var(--primary-color)]">MediSetu</h1>
          <p className="text-sm text-[var(--text-light)] mt-1">Bridging the Gap to Rural Healthcare</p>
        </div>

        {/* Role Selector */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-[var(--text-dark)] mb-2">I am a...</p>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[var(--primary-color-light)]">
            {roles.map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`w-full py-2 text-sm font-semibold rounded-md transition-colors ${
                  role === r
                    ? 'bg-[var(--primary-color)] text-white shadow'
                    : 'bg-transparent text-[var(--primary-color)] hover:bg-white/50'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* --- Step-based Form --- */}
        {step === 'phone' ? (
          // --- Step 1: Phone Number Input ---
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label htmlFor="phone" className="text-sm font-medium text-[var(--text-light)]">Phone Number</label>
              <div className="relative mt-1">
                <IoPhonePortraitOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" />
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your 10-digit number"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white hover:opacity-90 transition-opacity"
            >
              Send OTP
            </button>
          </form>
        ) : (
          // --- Step 2: OTP Input ---
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="otp" className="text-sm font-medium text-[var(--text-light)]">Enter OTP</label>
              <p className="text-xs text-[var(--text-light)]">Sent to {phone}. <button type="button" onClick={() => setStep('phone')} className="text-[var(--primary-color)] font-semibold">Change?</button></p>
              <div className="relative mt-1">
                <IoKeypadOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" />
                <input
                  id="otp"
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="6-digit code"
                  required
                  maxLength="6"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white hover:opacity-90 transition-opacity"
            >
              Verify & Login
            </button>
          </form>
        )}
      </div>

      <p className="text-xs text-center text-[var(--text-light)] mt-8">
        By continuing, you agree to our <a href="#" className="underline">Terms of Service</a>.
      </p>
    </div>
  );
}

export default Login;