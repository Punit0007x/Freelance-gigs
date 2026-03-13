import React from "react";

const SkillBadge = ({ skill, isDark, animation = true }) => {
  const skills = {
    React: { icon: "⚛️", color: "from-amber-500 to-orange-500" },
    "Node.js": { icon: "🟢", color: "from-orange-500 to-yellow-500" },
    Python: { icon: "🐍", color: "from-amber-500 to-yellow-500" },
    "Web Development": { icon: "🌐", color: "from-orange-500 to-red-500" },
    "UI Design": { icon: "🎨", color: "from-amber-600 to-orange-600" },
    "Content Writing": { icon: "✍️", color: "from-amber-500 to-yellow-500" },
    Figma: { icon: "🎭", color: "from-orange-500 to-pink-500" },
    MongoDB: { icon: "🍃", color: "from-amber-500 to-green-500" },
    "Adobe Suite": { icon: "🖼️", color: "from-red-500 to-orange-500" },
    Photography: { icon: "📷", color: "from-amber-500 to-yellow-500" },
    "Video Editing": { icon: "🎬", color: "from-orange-500 to-red-500" },
    AWS: { icon: "☁️", color: "from-amber-500 to-orange-500" },
    Stripe: { icon: "💳", color: "from-amber-500 to-yellow-500" },
    Firebase: { icon: "🔥", color: "from-orange-500 to-red-500" },
  };

  const skillData = skills[skill] || { icon: "⭐", color: "from-amber-500 to-orange-500" };

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-full px-5 py-2.5 font-semibold transition-all duration-300 hover-lift cursor-pointer ${
        isDark
          ? "bg-gradient-to-r from-gray-800 to-gray-700 text-gray-100 border border-gray-600 shadow-lg shadow-gray-900/50"
          : "bg-gradient-to-r from-white to-gray-50 text-gray-900 border border-amber-200 shadow-lg shadow-amber-500/10"
      } ${animation ? "animate-slide-in" : ""}`}
    >
      <span className="text-xl animate-bounce-subtle">{skillData.icon}</span>
      <span>{skill}</span>
    </div>
  );
};

const SkillsShowcase = ({ isDark }) => {
  const popularSkills = [
    "React", "Node.js", "Python", "Web Development", "UI Design",
    "Content Writing", "Figma", "MongoDB", "Adobe Suite", "Photography"
  ];

  return (
    <div className={`py-20 ${isDark ? "bg-gradient-to-br from-gray-800/50 to-gray-900/50" : "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center animate-fade-in">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-3 ${
            isDark ? "text-gray-100" : "text-gray-900"
          }`}>
            🔧 Popular Skills In Demand
          </h2>
          <p className={`text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Master these skills to land the best freelance gigs
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {popularSkills.map((skill, idx) => (
            <div key={skill} style={{ animation: `slideUp 0.5s ease-out ${idx * 0.06}s both` }}>
              <SkillBadge skill={skill} isDark={isDark} />
            </div>
          ))}
        </div>

        <div className={`mt-14 rounded-2xl p-8 text-center glass-lg backdrop-blur-lg hover-lift transition-smooth ${isDark ? "border-gray-700/50 bg-gray-800/30" : "border-amber-200/50 bg-white/40"}`}>
          <p className={`text-lg font-semibold leading-relaxed ${isDark ? "text-gray-300" : "text-gray-700"}`}>
            💡 <span className="gradient-text font-bold">Pro Tip:</span> Using in-demand skills increases your chances of landing high-paying gigs by <span className="animate-text-glow">5x</span>! 🚀
          </p>
        </div>
      </div>
    </div>
  );
};

export default SkillsShowcase;
