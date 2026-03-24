import React, { useState, useEffect } from "react";
import splashImage from "../assets/icons/splash.png";

const SplashScreen = ({ children, duration = 2500 }) => {
  const [showSplash, setShowSplash] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade out slightly before the duration ends
    const fadeTimer = setTimeout(
      () => {
        setFadeOut(true);
      },
      Math.max(0, duration - 500),
    );

    const timer = setTimeout(() => {
      setShowSplash(false);
    }, duration);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(timer);
    };
  }, [duration]);

  if (!showSplash) {
    return children;
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "#152464", // Brand theme color
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        transition: "opacity 0.5s ease-in-out",
        opacity: fadeOut ? 0 : 1,
      }}
    >
      <div
        className="animate-pulse"
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          src={splashImage}
          alt="Imza Logo"
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  );
};

export default SplashScreen;
