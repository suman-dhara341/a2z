// App.js (updated to remove the problematic useEffect)
import { useEffect, useState } from "react";
import Header from "./components/Header";
import ClockInOutCard from "./components/ClockInOutCard";
import TodaySummary from "./components/TodaySummary";
import NavigationTabs from "./components/NavigationTabs";
import QuickStats from "./components/QuickStats";
import Login from "./components/Login";

const App = () => {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState(null);
  const [hoursWorked, setHoursWorked] = useState("0:00");
  const [clockOutTime, setClockOutTime] = useState("--:--");
  const [statusText, setStatusText] = useState("Ready to Clock In");
  const [lastAction, setLastAction] = useState(
    "Last clocked out yesterday at 5:30 PM"
  );
  const [activeTab, setActiveTab] = useState("attendance");

  // Removed the useEffect that was causing the error

  // Retained the useEffect for hours worked calculation
  useEffect(() => {
    let workTimer;
    if (isClockedIn && clockInTime) {
      workTimer = setInterval(() => {
        const now = new Date();
        const totalMs = now - clockInTime;
        const totalHours = Math.floor(totalMs / (1000 * 60 * 60));
        const totalMinutes = Math.floor(
          (totalMs % (1000 * 60 * 60)) / (1000 * 60)
        );
        setHoursWorked(
          `${totalHours}:${totalMinutes.toString().padStart(2, "0")}`
        );
      }, 60000);
    }
    return () => clearInterval(workTimer);
  }, [isClockedIn, clockInTime]);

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
      setStatusText("Currently Working");
      setLastAction(`Clocked in at ${timeString}`);
      setHoursWorked("0:00");
      setClockOutTime("--:--");
    } else {
      setIsClockedIn(false);
      setStatusText("Clocked Out");
      setLastAction(`Clocked out at ${timeString}`);
      setClockOutTime(timeString);
      // Calculate final hours
      const totalMs = now - clockInTime;
      const totalHours = Math.floor(totalMs / (1000 * 60 * 60));
      const totalMinutes = Math.floor(
        (totalMs % (1000 * 60 * 60)) / (1000 * 60)
      );
      setHoursWorked(
        `${totalHours}:${totalMinutes.toString().padStart(2, "0")}`
      );
    }
  };

  return (
    // <Login />
    <div className="bg-gray-50 min-h-screen font-inter">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <ClockInOutCard
            isClockedIn={isClockedIn}
            statusText={statusText}
            lastAction={lastAction}
            toggleClock={toggleClock}
          />
          <TodaySummary
            clockInTime={
              clockInTime
                ? clockInTime.toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  })
                : "--:--"
            }
            clockOutTime={clockOutTime}
            hoursWorked={hoursWorked}
          />
        </div>
        <NavigationTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
};

export default App;
