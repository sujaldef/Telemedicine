import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import welcome1 from '../../assets/welcome1.jpg'; // Ensure this path is correct
import welcome2 from '../../assets/welcome2.jpg'; // Ensure this path is correct
import welcome3 from '../../assets/welcome2.jpg'; // Ensure this path is correct
import welcome4 from '../../assets/welcome2.jpg'; // Ensure this path is correct
// --- Onboarding Content ---
const onboardingSlides = [
  {
    image: welcome1,
    title: "Welcome to MediSetu",
    description: "Your trusted partner in bridging the gap to accessible rural healthcare.",
  },
  {
    image: welcome2,
    title: "Consultations Made Easy",
    description: "Schedule video calls with certified doctors and get professional medical advice.",
  },
  {
    image: welcome3,
    title: "Digital Prescriptions",
    description: "Receive e-prescriptions on your phone and forward them to a local pharmacist.",
  },
  {
    image: welcome4,
    title: "Join the Network",
    description: "Connecting patients, doctors, and pharmacists to improve rural healthcare for all.",
  },
];


// --- Onboarding Component ---
const Onboarding = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slideVariants = {
    hidden: (direction) => ({ opacity: 0, x: direction > 0 ? 300 : -300 }),
    visible: { opacity: 1, x: 0 },
    exit: (direction) => ({ opacity: 0, x: direction < 0 ? 300 : -300 }),
  };
  
  const [direction, setDirection] = useState(0);

  const paginate = (newDirection) => {
    const newIndex = currentSlide + newDirection;
    if (newIndex >= 0 && newIndex < onboardingSlides.length) {
      setDirection(newDirection);
      setCurrentSlide(newIndex);
    }
  };
  
  const swipeThreshold = 50;
  const onDragEnd = (e, { offset }) => {
    if (offset.x < -swipeThreshold) { // Swiped left
        paginate(1);
    } else if (offset.x > swipeThreshold) { // Swiped right
        paginate(-1);
    }
  };


  return (
    <div className="relative flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 font-sans text-white overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
                key={currentSlide}
                custom={direction}
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
                className="absolute inset-0 flex flex-col"
            >
                <img 
                    src={onboardingSlides[currentSlide].image} 
                    alt={onboardingSlides[currentSlide].title}
                    className="w-full h-3/5 object-cover"
                    draggable="false"
                />
                <div className="flex-1 flex flex-col justify-center items-center text-center p-8">
                    <h2 className="text-3xl font-bold mb-4">
                        {onboardingSlides[currentSlide].title}
                    </h2>
                    <p className="text-indigo-200 max-w-sm">
                        {onboardingSlides[currentSlide].description}
                    </p>
                </div>
            </motion.div>
        </AnimatePresence>

        {/* --- Fixed Bottom Controls --- */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
            <div className="flex justify-between items-center mb-6">
                <button 
                    onClick={() => paginate(-1)} 
                    className={`p-2 rounded-full transition-opacity ${currentSlide === 0 ? 'opacity-0 cursor-default' : 'hover:bg-white/10'}`}
                    disabled={currentSlide === 0}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <div className="flex justify-center items-center gap-2">
                    {onboardingSlides.map((_, index) => (
                        <div 
                            key={index}
                            className={`h-2 rounded-full transition-all duration-300 ${currentSlide === index ? 'w-6 bg-white' : 'w-2 bg-white/40'}`}
                        />
                    ))}
                </div>
                <button 
                    onClick={() => paginate(1)} 
                    className={`p-2 rounded-full transition-opacity ${currentSlide === onboardingSlides.length - 1 ? 'opacity-0 cursor-default' : 'hover:bg-white/10'}`}
                    disabled={currentSlide === onboardingSlides.length - 1}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
            
            <button onClick={onComplete} className="w-full py-4 text-center rounded-lg font-semibold bg-white text-blue-800 hover:bg-gray-200 transition-colors shadow-lg">
                Get Started
            </button>
        </div>
    </div>
  );
};


// --- Login Form Component ---
const LoginForm = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('phone');
  const [role, setRole] = useState('Patient');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  const roles = ['Patient', 'Doctor', 'Admin', 'Pharmacist'];

  const handleSendOtp = (e) => {
    e.preventDefault();
    console.log(`Sending OTP to ${phone} for role ${role}`);
    setStep('otp');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log(`Verifying OTP ${otp} and logging in...`);
    navigate(`/${role.toLowerCase()}/dashboard`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--background-main)] p-4 font-sans">
      <div className="w-full max-w-sm bg-[var(--background-card)] p-8 rounded-2xl shadow-xl">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-[var(--primary-color)]">MediSetu</h1>
          <p className="text-sm text-[var(--text-light)] mt-1">Bridging the Gap to Rural Healthcare</p>
        </div>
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
        {step === 'phone' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label htmlFor="phone" className="text-sm font-medium text-[var(--text-light)]">Phone Number</label>
              <div className="relative mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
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
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="otp" className="text-sm font-medium text-[var(--text-light)]">Enter OTP</label>
              <p className="text-xs text-[var(--text-light)]">Sent to {phone}. <button type="button" onClick={() => setStep('phone')} className="text-[var(--primary-color)] font-semibold">Change?</button></p>
              <div className="relative mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm2 2v2m0 4v2m0 4v2m4-10v2m0 4v2m0 4v2m4-10v2m0 4v2m0 4v2" />
                </svg>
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
};


// --- Main Controller Component ---
const Login = () => {
    const [showOnboarding, setShowOnboarding] = useState(true);

    if (showOnboarding) {
        return <Onboarding onComplete={() => setShowOnboarding(false)} />;
    }

    return <LoginForm />;
};

export default Login;

