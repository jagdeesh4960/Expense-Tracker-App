import React, { useEffect, useMemo } from 'react';
const SplashScreen = () => {
  useEffect(() => {
    
    const timer = setTimeout(() => {
    }, 3500);

    return () => clearTimeout(timer);
  }, []); 

  const appName = "ExpenseTracker";
  const splitIndex = 7; // After "Expense"

  // We use useMemo to generate the random animations once, so they don't change on re-renders.
  const charAnimations = useMemo(() => {
    const animations = ['come-from-top', 'come-from-bottom', 'come-from-left', 'come-from-right'];
    return appName.split('').map((_, index) => {
      const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
      return {
        animationClass: randomAnimation,
        delay: 0.5 + index * 0.07, // Animation starts sooner
      };
    });
  }, [appName]);


  return (
    <>
      <style>
        {`
          body {
            font-family: 'Inter', sans-serif;
            overflow: hidden; /* Hide scrollbars */
          }

          .splash-container {
            animation: fadeOut 1s ease-in forwards 2.0s; /* Fade out starts sooner */
          }

          @keyframes fadeOut {
            0% { opacity: 1; }
            100% { opacity: 0; visibility: hidden; }
          }
          
          /* Character Animation Styles */
          .char-animate {
            display: inline-block;
            opacity: 0;
            animation-duration: 0.8s;
            animation-fill-mode: forwards;
            animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1); /* Smooth spring-like effect */
          }

          @keyframes come-from-top {
            from { transform: translateY(-80px) rotate(-15deg); opacity: 0; }
            to { transform: translateY(0) rotate(0deg); opacity: 1; }
          }
          @keyframes come-from-bottom {
            from { transform: translateY(80px) scale(0.5); opacity: 0; }
            to { transform: translateY(0) scale(1); opacity: 1; }
          }
          @keyframes come-from-left {
            from { transform: translateX(-80px) rotate(-25deg); opacity: 0; }
            to { transform: translateX(0) rotate(0deg); opacity: 1; }
          }
          @keyframes come-from-right {
            from { transform: translateX(80px) rotate(25deg); opacity: 0; }
            to { transform: translateX(0) rotate(0deg); opacity: 1; }
          }

          .come-from-top { animation-name: come-from-top; }
          .come-from-bottom { animation-name: come-from-bottom; }
          .come-from-left { animation-name: come-from-left; }
          .come-from-right { animation-name: come-from-right; }
        `}
      </style>
      <div className="splash-container flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        
        {/* Animated Text - Made responsive and larger */}
        <div className="text-center text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
          {appName.split('').map((char, index) => (
            <span
              key={index}
              className={`
                char-animate 
                ${charAnimations[index].animationClass}
                ${index >= splitIndex ? 'text-blue-700 dark:text-blue-400' : 'text-gray-800 dark:text-white'}
              `}
              style={{ animationDelay: `${charAnimations[index].delay}s` }}
            >
              {char}
            </span>
          ))}
        </div>

      </div>
    </>
  );
};

export default SplashScreen;

