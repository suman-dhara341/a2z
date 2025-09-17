import React, { useState, useEffect } from "react";

const QuickActions = () => {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState(null);
  const [hoursWorked, setHoursWorked] = useState("0:00");
  const [status, setStatus] = useState("Ready to Clock In");
  const [lastAction, setLastAction] = useState(
    "Last clocked out yesterday at 5:30 PM"
  );

  const toggleClock = () => {
    const now = new Date();
    const timeString = now.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    if (!isClockedIn) {
      setIsClockedIn(true);
      setClockInTime(now);
      setStatus("Currently Working");
      setLastAction(`Clocked in at ${timeString}`);
    } else {
      setIsClockedIn(false);
      setStatus("Clocked Out");
      setLastAction(`Clocked out at ${timeString}`);
      if (clockInTime) {
        const diff = now - clockInTime;
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setHoursWorked(`${h}:${m.toString().padStart(2, "0")}`);
      }
    }
  };

  return (
    <div className="lg:col-span-1 bg-white rounded-xl shadow-lg p-6 text-center">
      <div className="w-24 h-24 clock-face rounded-full mx-auto mb-4 flex items-center justify-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
          <span className="text-2xl font-bold text-gray-900">
            {isClockedIn ? "Work" : "--:--"}
          </span>
        </div>
      </div>
      <div className="mb-4">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <div className="w-3 h-3 bg-green-500 rounded-full pulse-dot"></div>
          <span className="text-sm font-medium text-gray-900">{status}</span>
        </div>
        <p className="text-xs text-gray-600">{lastAction}</p>
      </div>
      <button
        onClick={toggleClock}
        className={`w-full py-3 px-6 rounded-lg font-medium transition-all transform hover:scale-105 ${
          isClockedIn
            ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white"
            : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
        }`}
      >
        {isClockedIn ? "Clock Out" : "Clock In"}
      </button>
      <p className="mt-2">Hours Worked: {hoursWorked}</p>
    </div>
  );
};

export default QuickActions;
