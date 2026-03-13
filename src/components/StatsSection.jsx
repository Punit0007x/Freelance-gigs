import React, { useEffect, useState } from "react";

const AnimatedCounter = ({ end, duration = 2000, isDark }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.floor(end * progress));
      
      if (progress === 1) {
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span className="font-bold gradient-text">{count.toLocaleString()}</span>;
};

const StatsSection = ({ isDark }) => {
  const stats = [
    {
      icon: "💼",
      label: "Total Jobs Posted",
      value: 2847,
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: "👥",
      label: "Active Freelancers",
      value: 15420,
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: "💰",
      label: "Total Paid Out",
      value: 9500000,
      isCurrency: true,
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: "⭐",
      label: "Avg Rating",
      value: 48,
      isFraction: true,
      color: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <div className={`py-16 ${isDark ? "bg-gray-800/50" : "bg-white/50"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className={`mb-12 text-center text-4xl font-bold ${
          isDark ? "text-gray-100" : "text-gray-900"
        }`}>
          By The Numbers
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:scale-105 ${
                isDark
                  ? "bg-gray-900/50 border border-gray-700/50 hover:border-purple-500/50"
                  : "bg-white/30 border border-white/50 hover:border-purple-400/50"
              } backdrop-blur-md`}
              style={{
                animation: `slideUp 0.6s ease-out ${idx * 0.1}s both`,
              }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              <div className="relative z-10">
                <div className="mb-4 text-4xl">{stat.icon}</div>
                <div className="mb-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
                  {stat.label}
                </div>
                <div className="text-4xl font-bold">
                  {stat.isCurrency && "₹"}
                  <AnimatedCounter
                    end={stat.value}
                    duration={2500}
                    isDark={isDark}
                  />
                  {stat.isFraction && "/5"}
                </div>
                <div className={`mt-4 h-1 w-full rounded-full overflow-hidden ${
                  isDark ? "bg-gray-700" : "bg-gray-300"
                }`}>
                  <div className={`h-full bg-gradient-to-r ${stat.color} animate-slide-in`} style={{ width: "100%" }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
