import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Onboarding from "./components/Onboarding";
import LoginForm from "./components/LoginForm";

const Login = () => {
  const [showOnboarding, setShowOnboarding] = useState(true);

  if (showOnboarding) {
    return <Onboarding onComplete={() => setShowOnboarding(false)} />;
  }

  return <LoginForm />;
};

export default Login;