import React from "react";
import JobBoardPage from "./pages/JobBoardPage";
import { useTheme } from "./hooks";

function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className={isDark ? "dark" : ""}>
      {/* Theme Toggle */}
      <div
        className={`fixed right-6 top-6 z-50 flex items-center rounded-full shadow-lg transition-all ${
          isDark ? "bg-gray-800" : "bg-white"
        }`}
      >
        <button
          onClick={toggleTheme}
          className={`flex items-center justify-center rounded-full p-3 transition-all hover:scale-110 active:scale-95 ${
            isDark
              ? "text-yellow-400 hover:bg-gray-700"
              : "text-gray-600 hover:bg-gray-100"
          }`}
          title={`Switch to ${isDark ? "light" : "dark"} theme`}
          aria-label="Toggle theme"
        >
          {isDark ? (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4.293 1.707a1 1 0 011.414 0l.707.707a1 1 0 11-1.414 1.414l-.707-.707a1 1 0 010-1.414zm2 2a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM10 18a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm4.293-1.707a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zm2-2a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM18 10a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm0-4a1 1 0 011 1v1a1 1 0 11-2 0V7a1 1 0 011-1zM2 10a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm0-4a1 1 0 011 1v1a1 1 0 11-2 0V7a1 1 0 011-1zm.293 8.293a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zm2-2a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM10 5a1 1 0 011 1v1a1 1 0 11-2 0V6a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </button>
      </div>

      {/* Main Content */}
      <JobBoardPage isDark={isDark} />
    </div>
  );
}

export default App;
