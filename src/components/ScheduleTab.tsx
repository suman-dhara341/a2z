import React, { useState } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  addMonths,
  subMonths,
  isToday,
} from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

const scheduleData = [
  { date: "2025-09-15", status: "present" },
  { date: "2025-09-16", status: "absent" },
  { date: "2025-09-17", status: "od" },
  { date: "2025-09-20", status: "present" },
  { date: "2025-09-21", status: "present" },
  { date: "2025-09-22", status: "od" },
  { date: "2025-09-25", status: "absent" },
];

const getStatusConfig = (status) => {
  switch (status) {
    case "present":
      return {
        label: "Present",
        className:
          "bg-green-500 text-white flex items-center gap-1 px-4 py-1 rounded-full font-semibold",
      };
    case "absent":
      return {
        label: "Absent",
        className:
          "bg-red-500 text-white flex items-center gap-1 px-4 py-1 rounded-full font-semibold",
      };
    case "od":
      return {
        label: "On Duty",
        className:
          "bg-yellow-400 text-white flex items-center gap-1 px-4 py-1 rounded-full font-semibold",
      };
    default:
      return { label: "", className: "" };
  }
};

const AttendanceCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 8, 1)); // September 2025

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 0 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const getDayStatus = (date) => {
    const found = scheduleData.find(
      (d) => d.date === format(date, "yyyy-MM-dd")
    );
    return found ? found.status : null;
  };

  const presentCount = scheduleData.filter(
    (d) => d.status === "present"
  ).length;
  const absentCount = scheduleData.filter((d) => d.status === "absent").length;
  const odCount = scheduleData.filter((d) => d.status === "od").length;

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Attendance Calendar</h1>
            <div className="text-gray-600 mt-1">
              Track your schedule and attendance
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="p-2 rounded bg-gray-200 hover:bg-gray-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-semibold">
              {format(currentMonth, "MMMM yyyy")}
            </span>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-2 rounded bg-gray-200 hover:bg-gray-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Legend Bar */}
        <div className="flex items-center gap-6 mb-4 mt-2">
          <span className="flex items-center gap-2 text-green-700 font-medium">
            <span className="rounded-full bg-green-100 p-1">
              <CheckCircle className="w-4 h-4" />
            </span>{" "}
            Present
          </span>
          <span className="flex items-center gap-2 text-red-700 font-medium">
            <span className="rounded-full bg-red-100 p-1">
              <XCircle className="w-4 h-4" />
            </span>{" "}
            Absent
          </span>
          <span className="flex items-center gap-2 text-yellow-700 font-medium">
            <span className="rounded-full bg-yellow-100 p-1">
              <Clock className="w-4 h-4" />
            </span>{" "}
            On Duty
          </span>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 text-center font-medium text-gray-600 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Calendar */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, i) => {
            const status = getDayStatus(day);
            const config = status ? getStatusConfig(status) : null;
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const todayCheck = isToday(day);

            return (
              <div
                key={i}
                className={`relative h-16 rounded-lg border flex flex-col items-center justify-center text-sm
                  ${isCurrentMonth ? "bg-white" : "bg-gray-100 text-gray-400"}
                  ${todayCheck ? "ring-2 ring-blue-400" : ""}`}
              >
                <span className="absolute top-2 right-2 font-medium text-xs">
                  {format(day, "d")}
                </span>
                {status && (
                  <span className={`${config?.className} mt-7`}>
                    {status === "present" && (
                      <CheckCircle className="w-4 h-4 mr-1" />
                    )}
                    {status === "absent" && (
                      <XCircle className="w-4 h-4 mr-1" />
                    )}
                    {status === "od" && <Clock className="w-4 h-4 mr-1" />}
                    {config?.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Summary Bar */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="rounded-lg px-4 py-2 bg-green-100 text-center">
            <div className="text-2xl font-bold text-green-600">
              {presentCount}
            </div>
            <div className="text-green-700 font-medium">Present Days</div>
          </div>
          <div className="rounded-lg px-4 py-2 bg-red-100 text-center">
            <div className="text-2xl font-bold text-red-600">{absentCount}</div>
            <div className="text-red-700 font-medium">Absent Days</div>
          </div>
          <div className="rounded-lg px-4 py-2 bg-yellow-100 text-center">
            <div className="text-2xl font-bold text-yellow-600">{odCount}</div>
            <div className="text-yellow-700 font-medium">On Duty Days</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceCalendar;
