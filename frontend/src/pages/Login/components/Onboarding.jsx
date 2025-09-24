import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import welcome1 from "../../../assets/welcome1.jpg";
import welcome2 from "../../../assets/welcome2.jpg";
import welcome3 from "../../../assets/welcome3.jpg";
import welcome4 from "../../../assets/welcome4.jpg";

const onboardingSlides = [
  {
    image: welcome1,
    title: "Welcome to MediSetu",
    description:
      "Your trusted partner in bridging the gap to accessible rural healthcare.",
  },
  {
    image: welcome2,
    title: "Consultations Made Easy",
    description:
      "Schedule video calls with certified doctors and get professional medical advice.",
  },
  {
    image: welcome3,
    title: "Digital Prescriptions",
    description:
      "Receive e-prescriptions on your phone and forward them to a local pharmacist.",
  },
  {
    image: welcome4,
    title: "Join the Network",
    description:
      "Connecting patients, doctors, and pharmacists to improve rural healthcare for all.",
  },
];

const Onboarding = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    hidden: (direction) => ({
      opacity: 0,
      x: direction > 0 ? 300 : -300,
      scale: 0.95,
    }),
    visible: { opacity: 1, x: 0, scale: 1 },
    exit: (direction) => ({
      opacity: 0,
      x: direction < 0 ? 300 : -300,
      scale: 0.95,
    }),
  };

  const paginate = (newDirection) => {
    const newIndex = currentSlide + newDirection;
    if (newIndex >= 0 && newIndex < onboardingSlides.length) {
      setDirection(newDirection);
      setCurrentSlide(newIndex);
    }
  };

  const swipeThreshold = 50;
  const onDragEnd = (e, { offset }) => {
    if (offset.x < -swipeThreshold) paginate(1);
    else if (offset.x > swipeThreshold) paginate(-1);
  };

  return (
    <div className="relative flex flex-col min-h-screen font-sans text-[var(--primary-text-color)] bg-gradient-to-br from-[#0d1b2a] via-[#1b263b] to-[#415a77] overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
          className="absolute inset-0 flex flex-col"
        >
          {/* Image */}
          <img
            src={onboardingSlides[currentSlide].image}
            alt={onboardingSlides[currentSlide].title}
            className="w-full h-1/2 object-cover shadow-lg"
            draggable="false"
          />

          {/* Content */}
          <div className="flex-1 flex flex-col justify-center items-center text-center px-8">
            <h2 className="text-4xl font-display font-bold text-[var(--primary-color)] mb-4">
              {onboardingSlides[currentSlide].title}
            </h2>
            <p className="text-base text-[var(--text-light)] max-w-md leading-relaxed">
              {onboardingSlides[currentSlide].description}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
        <div className="flex justify-between items-center mb-6">
          {/* Prev */}
          <button
            onClick={() => paginate(-1)}
            className={`p-2 rounded-full transition ${
              currentSlide === 0
                ? "opacity-0 cursor-default"
                : "hover:bg-[var(--primary-color-light)]/20"
            }`}
            disabled={currentSlide === 0}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex justify-center items-center gap-2">
            {onboardingSlides.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-6 bg-[var(--primary-color)]"
                    : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Next */}
          <button
            onClick={() => paginate(1)}
            className={`p-2 rounded-full transition ${
              currentSlide === onboardingSlides.length - 1
                ? "opacity-0 cursor-default"
                : "hover:bg-[var(--primary-color-light)]/20"
            }`}
            disabled={currentSlide === onboardingSlides.length - 1}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* CTA */}
        <button
          onClick={onComplete}
          className="w-full py-4 rounded-lg font-semibold bg-[var(--primary-color)] text-[var(--text-dark)] hover:bg-[var(--primary-color-light)] transition-colors shadow-lg"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
