import React, { useState } from "react";
import { formatBudget, truncateText } from "../utils/formatUtils";
import { formatRelativeTime } from "../utils/dateUtils";
import useLocalStorage from "../hooks/useLocalStorage";

const GigCard = ({ gig, onCardClick, isDark }) => {
  const [savedGigs, setSavedGigs] = useLocalStorage("savedGigs", []);
  const isSaved = savedGigs.includes(gig.id);
  const [showActions, setShowActions] = useState(false);

  const handleSaveToggle = (e) => {
    e.stopPropagation();
    setSavedGigs((prev) =>
      isSaved ? prev.filter((id) => id !== gig.id) : [...prev, gig.id]
    );
  };

  const getBudgetBarWidth = () => {
    const minGig = 5000;
    const maxGig = 50000;
    return ((gig.budget - minGig) / (maxGig - minGig)) * 100;
  };

  const getUrgencyInfo = () => {
    if (!gig.deadline) return null;
    const daysLeft = Math.ceil((gig.deadline - new Date()) / (1000 * 60 * 60 * 24));
    if (daysLeft < 0) return { text: "Closed", color: "text-red-500", bgColor: isDark ? "bg-red-900/30" : "bg-red-100" };
    if (daysLeft <= 3) return { text: `Closes in ${daysLeft} day${daysLeft !== 1 ? "s" : ""}`, color: "text-red-500", bgColor: isDark ? "bg-red-900/30" : "bg-red-100" };
    if (daysLeft <= 7) return { text: `Closes in ${daysLeft} days`, color: "text-orange-500", bgColor: isDark ? "bg-orange-900/30" : "bg-orange-100" };
    return null;
  };

  const getApplicantPercentage = () => {
    if (!gig.maxApplicants) return 0;
    return (gig.applicants / gig.maxApplicants) * 100;
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < fullStars ? "text-yellow-400" : i === fullStars && hasHalf ? "text-yellow-400/50" : "text-gray-400"}>
            ★
          </span>
        ))}
      </div>
    );
  };

  const urgencyInfo = getUrgencyInfo();

  return (
    <div
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      onClick={() => onCardClick(gig)}
      className={`group cursor-pointer overflow-hidden rounded-2xl hover-lift transition-smooth relative ${
        isDark
          ? "glass-lg border border-gray-700/50 hover:border-amber-500/50 hover:shadow-amber-500/10"
          : "glass-lg border border-white/50 hover:border-amber-400/50 hover:shadow-amber-400/20"
      }`}
      style={{
        animation: `scaleIn 0.4s ease-out`,
      }}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

      {/* Quick Action Buttons - appear on hover */}
      <div className={`absolute top-2 right-2 z-30 flex gap-2 transition-all duration-300 ${showActions ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"}`}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            alert(`Contact client for gig: ${gig.title}`);
          }}
          className="p-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/40 text-blue-400 transition-all"
          title="Contact client"
        >
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            alert(`Apply for gig: ${gig.title}`);
          }}
          className="p-2 rounded-lg bg-green-500/20 hover:bg-green-500/40 text-green-400 transition-all"
          title="Apply now"
        >
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigator.clipboard.writeText(`Check out this gig: ${gig.title}`);
            alert("Gig link copied!");
          }}
          className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/40 text-purple-400 transition-all"
          title="Share gig"
        >
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8.684 13.342C8.886 12.938 9 12.469 9 12c0-2.21-1.791-4-4-4s-4 1.79-4 4 1.791 4 4 4c.469 0 .938-.114 1.342-.316m14.976-5.684a9 9 0 10-12.968 8.99m11.313-2.298a9.005 9.005 0 01-1.262 1.9c-1.433 1.433-3.415 2.286-5.598 2.286-2.182 0-4.164-.853-5.597-2.286a9.005 9.005 0 01-1.263-1.9" />
          </svg>
        </button>
      </div>

      {/* Urgency Badge */}
      {urgencyInfo && (
        <div className={`absolute top-2 left-2 z-20 px-2.5 py-1 rounded-full text-xs font-bold ${urgencyInfo.bgColor} ${urgencyInfo.color}`}>
          {urgencyInfo.text}
        </div>
      )}

      {/* Header */}
      <div className="relative z-10 space-y-2 border-b border-gray-200/30 p-4 dark:border-gray-700/30">
        <div className="flex items-start justify-between gap-2">
          <h3 className={`flex-1 text-sm font-semibold line-clamp-2 ${
            isDark ? "text-gray-100" : "text-gray-900"
          }`}>
            {gig.title}
          </h3>
          <button
            onClick={handleSaveToggle}
            className={`flex-shrink-0 transition-colors ${
              isSaved ? "text-blue-500" : isDark ? "text-gray-400" : "text-gray-400"
            } hover:text-blue-500`}
            title={isSaved ? "Remove from saved" : "Save gig"}
          >
            <svg
              className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`}
              fill={isSaved ? "currentColor" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 19V5z"
              />
            </svg>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-lg hover:shadow-amber-500/50 transition-all ${
              isDark ? "shadow-amber-500/20" : "shadow-amber-500/30"
            }`}
          >
            {gig.category}
          </span>
          <span
            className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
              gig.experienceLevel === "Beginner"
                ? isDark
                  ? "bg-green-900/30 text-green-300"
                  : "bg-green-100 text-green-800"
                : gig.experienceLevel === "Intermediate"
                  ? isDark
                    ? "bg-yellow-900/30 text-yellow-300"
                    : "bg-yellow-100 text-yellow-800"
                  : isDark
                    ? "bg-purple-900/30 text-purple-300"
                    : "bg-purple-100 text-purple-800"
            }`}
          >
            {gig.experienceLevel}
          </span>
        </div>

        {/* Client Rating */}
        {gig.clientRating && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {renderStars(gig.clientRating)}
            </div>
            <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              {gig.clientRating.toFixed(1)} from {gig.clientName}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 space-y-3 p-4">
        <p className={`text-sm line-clamp-2 ${
          isDark ? "text-gray-400" : "text-gray-600"
        }`}>
          {gig.description}
        </p>

        {/* Stats */}
        <div className={`flex items-center justify-between text-xs ${
          isDark ? "text-gray-400" : "text-gray-500"
        }`}>
          <span>{gig.applicants} applied</span>
          <span>{formatRelativeTime(gig.postedDate)}</span>
        </div>

        {/* Applicant Progress Bar */}
        {gig.maxApplicants && (
          <div className="space-y-1">
            <div className={`flex justify-between text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              <span>Applicants</span>
              <span>{gig.applicants}/{gig.maxApplicants}</span>
            </div>
            <div className={`h-2 w-full overflow-hidden rounded-full ${
              isDark ? "bg-gray-700/50" : "bg-gray-200/50"
            }`}>
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 transition-all duration-300"
                style={{ width: `${getApplicantPercentage()}%` }}
              />
            </div>
          </div>
        )}

        {/* Budget Bar */}
        <div className="space-y-1">
          <div className={`h-3 w-full overflow-hidden rounded-full ${
            isDark ? "bg-gray-700/50" : "bg-gray-200/50"
          }`}>
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-orange-500/50"
              style={{ width: `${getBudgetBarWidth()}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={`relative z-10 border-t px-4 py-3 ${
        isDark ? "border-gray-700/30" : "border-gray-200/30"
      }`}>
        <div className="flex items-center justify-between">
          <span className="font-bold gradient-text text-lg">
            {formatBudget(gig.budget)}
          </span>
          <span className={`text-xs ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}>
            {gig.remote ? "🌐 Remote" : `📍 ${gig.location}`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default GigCard;
