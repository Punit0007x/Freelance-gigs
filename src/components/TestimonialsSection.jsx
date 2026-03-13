import React from "react";

const TestimonialCard = ({ review, isDark, delay = 0 }) => {
  return (
    <div
      className={`rounded-2xl p-8 hover-lift transition-smooth ${
        isDark
          ? "bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-gray-700/50 shadow-lg shadow-gray-900/50"
          : "bg-gradient-to-br from-white/90 to-gray-50/90 border border-amber-200/30 shadow-lg shadow-amber-500/10"
      }`}
      style={{
        animation: `scaleIn 0.5s ease-out ${delay}s both`,
      }}
    >
      {/* Stars with animation */}
      <div className="mb-4 flex gap-1 text-xl">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={`transition-all duration-300 hover:scale-125 ${i < review.rating ? "animate-bounce-subtle" : "opacity-50"}`} style={{ animationDelay: `${i * 0.1}s` }}>
            {i < review.rating ? "⭐" : "☆"}
          </span>
        ))}
      </div>

      {/* Review text */}
      <p className={`mb-5 leading-relaxed italic ${isDark ? "text-gray-300" : "text-gray-700"}`}>
        "{review.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 border-t border-gray-500/20 pt-4">
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg shadow-amber-500/30 flex-shrink-0" />
        <div>
          <div className={`font-bold ${isDark ? "text-gray-100" : "text-gray-900"}`}>
            {review.author}
          </div>
          <div className={`text-xs font-medium ${isDark ? "text-gray-500" : "text-gray-600"}`}>
            {review.role}
          </div>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection = ({ isDark }) => {
  const testimonials = [
    {
      id: 1,
      text: "This platform changed my freelance career. Found amazing clients and tripled my income in just 3 months!",
      author: "Sarah Chen",
      role: "Frontend Developer",
      rating: 5,
    },
    {
      id: 2,
      text: "Best gig marketplace I've used. Fair pricing, responsive clients, and great support team.",
      author: "Raj Patel",
      role: "UI/UX Designer",
      rating: 5,
    },
    {
      id: 3,
      text: "The filtering and search is insanely good. Found exactly what I was looking for in minutes.",
      author: "Emma Wilson",
      role: "Content Writer",
      rating: 5,
    },
    {
      id: 4,
      text: "Payments are fast, communication is smooth. Already booked 8 gigs in my first month!",
      author: "Aditya Kumar",
      role: "Full Stack Developer",
      rating: 5,
    },
  ];

  return (
    <div className={`py-20 ${isDark ? "bg-gradient-to-br from-gray-900 to-gray-800" : "bg-gradient-to-br from-white via-amber-50 to-yellow-50"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center animate-fade-in">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-3 ${
            isDark ? "text-gray-100" : "text-gray-900"
          }`}>
            💬 What Freelancers Say
          </h2>
          <p className={`text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Join thousands of successful freelancers earning amazing money
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((review, idx) => (
            <TestimonialCard
              key={review.id}
              review={review}
              isDark={isDark}
              delay={idx * 0.1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
