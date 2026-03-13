import React, { useState, useEffect } from "react";

const HeroSection = ({ onSearchClick, isDark }) => {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Find Your Next Amazing Freelance Gig";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative overflow-hidden ${isDark ? "bg-gray-900" : "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"}`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-orange-500/20 to-yellow-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-amber-400/10 to-orange-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      {/* Decorative floating elements */}
      <div className="absolute top-20 left-10 w-3 h-3 bg-amber-500 rounded-full animate-bounce-subtle opacity-60" />
      <div className="absolute top-32 right-16 w-2 h-2 bg-orange-500 rounded-full animate-bounce-subtle opacity-40" style={{ animationDelay: "0.5s" }} />
      <div className="absolute bottom-32 left-1/4 w-2.5 h-2.5 bg-yellow-500 rounded-full animate-bounce-subtle opacity-50" style={{ animationDelay: "1s" }} />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center animate-fade-in">
          <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight ${
            isDark 
              ? "text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400" 
              : "text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600"
          }`}>
            {displayedText}
            <span className="animate-pulse text-amber-500 dark:text-amber-400">|</span>
          </h1>

          <p className={`mt-6 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed animate-slide-up`} style={{ animationDelay: "0.2s" }}>
            Connect with top clients, grow your skills, and earn amazing pay. All from home.
          </p>

          {/* Stats with enhanced animations */}
          <div className="mt-12 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className={`p-4 rounded-xl hover-lift cursor-default ${isDark ? "bg-gradient-to-br from-amber-900/20 to-orange-900/20" : "bg-gradient-to-br from-amber-100/50 to-orange-100/50"} backdrop-blur-md border ${isDark ? "border-amber-700/30" : "border-amber-300/30"}`} style={{ animation: "slideUp 0.5s ease-out" }}>
              <div className="text-3xl font-bold gradient-text">30+</div>
              <div className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>Active Gigs</div>
            </div>
            <div className={`p-4 rounded-xl hover-lift cursor-default ${isDark ? "bg-gradient-to-br from-amber-900/20 to-orange-900/20" : "bg-gradient-to-br from-amber-100/50 to-orange-100/50"} backdrop-blur-md border ${isDark ? "border-amber-700/30" : "border-amber-300/30"}`} style={{ animation: "slideUp 0.5s ease-out 0.1s forwards" }}>
              <div className="text-3xl font-bold gradient-text">14</div>
              <div className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>Categories</div>
            </div>
            <div className={`p-4 rounded-xl hover-lift cursor-default ${isDark ? "bg-gradient-to-br from-amber-900/20 to-orange-900/20" : "bg-gradient-to-br from-amber-100/50 to-orange-100/50"} backdrop-blur-md border ${isDark ? "border-amber-700/30" : "border-amber-300/30"}`} style={{ animation: "slideUp 0.5s ease-out 0.2s forwards" }}>
              <div className="text-3xl font-bold gradient-text">₹50K</div>
              <div className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>Max Budget</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
