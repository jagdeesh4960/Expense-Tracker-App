// src/pages/SplashWrapper.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SplashScreen from "../components/SplashScreen"; // Adjust the path if needed

const SplashWrapper = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/", { replace: true }); // Navigate to dashboard after splash
    }, 4500); // Match animation duration
    return () => clearTimeout(timer);
  }, [navigate]);

  return <SplashScreen />;
};

export default SplashWrapper;
