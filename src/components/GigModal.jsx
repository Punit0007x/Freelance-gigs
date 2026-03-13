import React, { useState, useEffect } from "react";
import { formatBudget, truncateText } from "../utils/formatUtils";
import { formatRelativeTime, formatDateTime } from "../utils/dateUtils";
import useLocalStorage from "../hooks/useLocalStorage";

const GigModal = ({ gig, isOpen, onClose, isDark, allGigs = [] }) => {
  const [savedGigs, setSavedGigs] = useLocalStorage("savedGigs", []);
  const isSaved = savedGigs.includes(gig?.id);
  const [isClosing, setIsClosing] = useState(false);
  const [activeTab, setActiveTab] = useState("details"); // details, timeline, contact, share
  const [message, setMessage] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setIsClosing(false);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 200);
  };

  const handleSaveToggle = (e) => {
    e.stopPropagation();
    setSavedGigs((prev) =>
      isSaved ? prev.filter((id) => id !== gig.id) : [...prev, gig.id]
    );
  };

  const getSimilarGigs = () => {
    if (!allGigs || !gig) return [];
    return allGigs
      .filter((g) => g.category === gig.category && g.id !== gig.id)
      .slice(0, 3);
  };

  const getTimelineStatus = () => {
    if (!gig.deadline || !gig.postedDate) return [];
    const now = new Date();
    const isDeadlinePassed = now > gig.deadline;
    const isPosted = true; // Posted is always in the past
    
    return [
      { 
        title: "Posted", 
        date: formatDateTime(gig.postedDate), 
        completed: true, 
        icon: "📝" 
      },
      { 
        title: "Deadline", 
        date: formatDateTime(gig.deadline), 
        completed: !isDeadlinePassed, 
        icon: "🎯",
        status: isDeadlinePassed ? "Closed" : "Active"
      },
      { 
        title: "Hiring Complete", 
        date: "TBD", 
        completed: false, 
        icon: "✅" 
      }
    ];
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < fullStars ? "text-yellow-400 text-lg" : i === fullStars && hasHalf ? "text-yellow-400/50 text-lg" : "text-gray-400 text-lg"}>
            ★
          </span>
        ))}
      </div>
    );
  };

  const handleShareClick = () => {
    const shareText = `Check out this gig: "${gig.title}" - Budget: ${formatBudget(gig.budget)}`;
    navigator.clipboard.writeText(shareText);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleMessageSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      alert(`Message sent to ${gig.clientName}: "${message}"`);
      setMessage("");
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-200 ${
          isClosing
            ? "bg-black/0 opacity-0"
            : "bg-black/50 opacity-100"
        }`}
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className={`relative w-full max-h-[90vh] max-w-2xl rounded-lg shadow-xl transform transition-all duration-200 overflow-y-auto ${
            isDark ? "bg-gray-900" : "bg-white"
          } ${
            isClosing
              ? "scale-95 opacity-0"
              : "scale-100 opacity-100"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className={`absolute right-4 top-4 z-10 rounded-full p-2 transition-colors ${
              isDark
                ? "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-300"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
            title="Close (ESC)"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Content */}
          <div className="p-6">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <h1 className={`mb-2 text-2xl font-bold ${
                    isDark ? "text-gray-100" : "text-gray-900"
                  }`}>
                    {gig.title}
                  </h1>
                  <p className={`flex items-center gap-2 text-sm ${
                    isDark ? "text-gray-400" : "text-gray-600"
                  }`}>
                    <span>📊 {gig.applicants} applicants</span>
                    <span>•</span>
                    <span>{formatRelativeTime(gig.postedDate)}</span>
                  </p>
                </div>
                <button
                  onClick={handleSaveToggle}
                  className={`flex-shrink-0 rounded-lg p-3 transition-colors ${
                    isSaved
                      ? isDark
                        ? "bg-blue-900/30 text-blue-400"
                        : "bg-blue-100 text-blue-600"
                      : isDark
                        ? "bg-gray-800 text-gray-400 hover:bg-gray-700"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <svg
                    className={`h-6 w-6 ${isSaved ? "fill-current" : ""}`}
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

              {/* Meta */}
              <div className="mt-4 flex flex-wrap gap-2">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                    isDark
                      ? "bg-blue-900/30 text-blue-300"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  🏷️ {gig.category}
                </span>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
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
                  ⭐ {gig.experienceLevel}
                </span>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                    isDark
                      ? "bg-gray-800 text-gray-300"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {gig.remote ? "🌐 Remote" : `📍 ${gig.location}`}
                </span>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className={`mb-6 flex gap-2 border-b ${isDark ? "border-gray-700" : "border-gray-200"}`}>
              {["details", "timeline", "contact", "share"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-medium transition-colors capitalize ${
                    activeTab === tab
                      ? isDark
                        ? "border-b-2 border-blue-500 text-blue-400"
                        : "border-b-2 border-blue-600 text-blue-600"
                      : isDark
                        ? "text-gray-400 hover:text-gray-300"
                        : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab === "details" && "📄 Details"}
                  {tab === "timeline" && "📅 Timeline"}
                  {tab === "contact" && "💬 Message"}
                  {tab === "share" && "🔗 Share"}
                </button>
              ))}
            </div>

            {/* Details Tab */}
            {activeTab === "details" && (
              <>
                {/* Details Grid */}
                <div className={`mb-6 grid grid-cols-2 gap-4 rounded-lg border ${
                  isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"
                } p-4`}>
                  <div>
                    <p className={`text-xs font-semibold uppercase ${
                      isDark ? "text-gray-400" : "text-gray-600"
                    }`}>
                      Budget
                    </p>
                    <p className={`mt-1 text-lg font-bold ${
                      isDark ? "text-blue-400" : "text-blue-600"
                    }`}>
                      {formatBudget(gig.budget)}
                    </p>
                  </div>
                  <div>
                    <p className={`text-xs font-semibold uppercase ${
                      isDark ? "text-gray-400" : "text-gray-600"
                    }`}>
                      Posted
                    </p>
                    <p className={`mt-1 font-semibold ${
                      isDark ? "text-gray-100" : "text-gray-900"
                    }`}>
                      {formatRelativeTime(gig.postedDate)}
                    </p>
                  </div>
                  <div>
                    <p className={`text-xs font-semibold uppercase ${
                      isDark ? "text-gray-400" : "text-gray-600"
                    }`}>
                      Client
                    </p>
                    <p className={`mt-1 font-semibold ${
                      isDark ? "text-gray-100" : "text-gray-900"
                    }`}>
                      {gig.clientName}
                    </p>
                  </div>
                  <div>
                    <p className={`text-xs font-semibold uppercase ${
                      isDark ? "text-gray-400" : "text-gray-600"
                    }`}>
                      Location
                    </p>
                    <p className={`mt-1 font-semibold ${
                      isDark ? "text-gray-100" : "text-gray-900"
                    }`}>
                      {gig.location}
                    </p>
                  </div>
                </div>

                {/* Client Profile Card */}
                {gig.clientRating && (
                  <div className={`mb-6 rounded-lg border p-4 ${
                    isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"
                  }`}>
                    <h3 className={`mb-3 font-semibold ${
                      isDark ? "text-gray-100" : "text-gray-900"
                    }`}>
                      👤 Client Profile
                    </h3>
                    <div className="space-y-2">
                      <p className={`font-medium ${isDark ? "text-gray-100" : "text-gray-900"}`}>
                        {gig.clientName}
                      </p>
                      <div className="flex items-center gap-2">
                        {renderStars(gig.clientRating)}
                        <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                          {gig.clientRating.toFixed(1)} rating
                        </span>
                      </div>
                      <p className={`text-sm italic ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        "{gig.clientReviews}"
                      </p>
                    </div>
                  </div>
                )}

                {/* Description */}
                <div className="mb-6">
                  <h2 className={`mb-2 text-lg font-semibold ${
                    isDark ? "text-gray-100" : "text-gray-900"
                  }`}>
                    About This Gig
                  </h2>
                  <p className={`whitespace-pre-wrap ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}>
                    {gig.description}
                  </p>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h2 className={`mb-3 text-lg font-semibold ${
                    isDark ? "text-gray-100" : "text-gray-900"
                  }`}>
                    Required Skills
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {gig.skills?.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                          isDark
                            ? "bg-gray-800 text-gray-200"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Similar Gigs */}
                {getSimilarGigs().length > 0 && (
                  <div className="mb-6">
                    <h2 className={`mb-3 text-lg font-semibold ${
                      isDark ? "text-gray-100" : "text-gray-900"
                    }`}>
                      Similar Gigs in {gig.category}
                    </h2>
                    <div className="space-y-2">
                      {getSimilarGigs().map((similarGig) => (
                        <div
                          key={similarGig.id}
                          className={`rounded-lg border p-3 transition-colors hover:bg-opacity-70 ${
                            isDark ? "border-gray-700 bg-gray-800/50" : "border-gray-200 bg-gray-50"
                          }`}
                        >
                          <p className={`font-medium ${isDark ? "text-gray-100" : "text-gray-900"}`}>
                            {similarGig.title}
                          </p>
                          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                            {formatBudget(similarGig.budget)} • {similarGig.applicants} applicants
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Timeline Tab */}
            {activeTab === "timeline" && (
              <div className="mb-6">
                <h2 className={`mb-4 text-lg font-semibold ${
                  isDark ? "text-gray-100" : "text-gray-900"
                }`}>
                  Gig Timeline
                </h2>
                <div className="space-y-4">
                  {getTimelineStatus().map((stage, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`h-10 w-10 flex items-center justify-center rounded-full ${
                          stage.completed
                            ? isDark ? "bg-green-900/30 text-green-400" : "bg-green-100 text-green-700"
                            : isDark ? "bg-gray-700 text-gray-400" : "bg-gray-300 text-gray-600"
                        }`}>
                          {stage.icon}
                        </div>
                        {index < getTimelineStatus().length - 1 && (
                          <div className={`h-12 w-1 ${
                            stage.completed ? "bg-green-500/50" : isDark ? "bg-gray-700" : "bg-gray-300"
                          }`} />
                        )}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className={`font-semibold ${isDark ? "text-gray-100" : "text-gray-900"}`}>
                          {stage.title}
                        </p>
                        <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                          {stage.date}
                        </p>
                        {stage.status && (
                          <span className={`inline-block mt-1 px-2 py-1 text-xs font-medium rounded ${
                            stage.status === "Closed"
                              ? isDark ? "bg-red-900/30 text-red-400" : "bg-red-100 text-red-700"
                              : isDark ? "bg-green-900/30 text-green-400" : "bg-green-100 text-green-700"
                          }`}>
                            {stage.status}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact/Message Tab */}
            {activeTab === "contact" && (
              <div className="mb-6">
                <h2 className={`mb-4 text-lg font-semibold ${
                  isDark ? "text-gray-100" : "text-gray-900"
                }`}>
                  Contact {gig.clientName}
                </h2>
                <form onSubmit={handleMessageSubmit} className="space-y-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDark ? "text-gray-300" : "text-gray-700"
                    }`}>
                      Your Message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Introduce yourself and explain why you're a good fit for this gig..."
                      className={`h-32 w-full rounded-lg border px-4 py-2 ${
                        isDark
                          ? "border-gray-600 bg-gray-800 text-gray-100 placeholder-gray-500"
                          : "border-gray-300 bg-white text-gray-900 placeholder-gray-400"
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!message.trim()}
                    className={`w-full rounded-lg px-4 py-2 font-semibold transition-all ${
                      message.trim()
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : isDark ? "bg-gray-700 text-gray-400 cursor-not-allowed" : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Send Message
                  </button>
                </form>
              </div>
            )}

            {/* Share Tab */}
            {activeTab === "share" && (
              <div className="mb-6 space-y-4">
                <h2 className={`text-lg font-semibold ${
                  isDark ? "text-gray-100" : "text-gray-900"
                }`}>
                  Share This Gig
                </h2>
                <div className="space-y-3">
                  <button
                    onClick={handleShareClick}
                    className={`w-full rounded-lg px-4 py-3 font-semibold transition-all ${
                      copiedLink
                        ? isDark ? "bg-green-900/30 text-green-400" : "bg-green-100 text-green-700"
                        : isDark ? "bg-gray-800 hover:bg-gray-700 text-gray-100" : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    {copiedLink ? "✓ Copied to Clipboard!" : "📋 Copy Gig Details"}
                  </button>
                  <button
                    onClick={() => {
                      const text = `Check out this gig: "${gig.title}" - Budget: ${formatBudget(gig.budget)}`;
                      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
                      window.open(whatsappUrl);
                    }}
                    className={`w-full rounded-lg px-4 py-3 font-semibold transition-all ${
                      isDark ? "bg-green-900/30 hover:bg-green-900/50 text-green-400" : "bg-green-100 hover:bg-green-200 text-green-700"
                    }`}
                  >
                    💚 Share on WhatsApp
                  </button>
                  <button
                    onClick={() => {
                      const text = `Check out this gig: "${gig.title}" - Budget: ${formatBudget(gig.budget)}`;
                      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
                      window.open(twitterUrl);
                    }}
                    className={`w-full rounded-lg px-4 py-3 font-semibold transition-all ${
                      isDark ? "bg-blue-900/30 hover:bg-blue-900/50 text-blue-400" : "bg-blue-100 hover:bg-blue-200 text-blue-700"
                    }`}
                  >
                    🐦 Share on Twitter
                  </button>
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-700">
              <button
                className={`flex-1 rounded-lg px-6 py-3 font-semibold transition-all ${
                  isDark
                    ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
                    : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
                }`}
              >
                Apply Now
              </button>
              <button
                onClick={handleClose}
                className={`rounded-lg px-6 py-3 font-semibold transition-all cursor-pointer ${
                  isDark
                    ? "border border-gray-700 text-gray-100 hover:bg-gray-800"
                    : "border border-gray-300 text-gray-900 hover:bg-gray-50"
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GigModal;
