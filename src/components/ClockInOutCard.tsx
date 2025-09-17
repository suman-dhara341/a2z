// components/ClockInOutCard.js
import React, { useState, useEffect } from "react";

const ClockInOutCard = ({
  isClockedIn,
  statusText,
  lastAction,
  toggleClock,
}) => {
  const [currentClockTime, setCurrentClockTime] = useState("--:--");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setCurrentClockTime(timeString.substring(0, 5));
    };

    updateClock(); // Initial update
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <div className="w-24 h-24 clock-face rounded-full mx-auto mb-4 flex items-center justify-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-gray-900">
              {currentClockTime}
            </span>
          </div>
        </div>
        <div className="mb-4">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-3 h-3 bg-green-500 rounded-full pulse-dot"></div>
            <span className="text-sm font-medium text-gray-900">
              {statusText}
            </span>
          </div>
          <p className="text-xs text-gray-600">{lastAction}</p>
        </div>
        <button
          onClick={toggleClock}
          className={`w-full ${
            isClockedIn
              ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
              : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
          } text-white py-3 px-6 rounded-lg font-medium transition-all transform hover:scale-105`}
        >
          {isClockedIn ? "Clock Out" : "Clock In"}
        </button>
      </div>
    </div>
  );
};

export default ClockInOutCard;
