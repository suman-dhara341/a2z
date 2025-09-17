// components/QuickStats.js
import React from "react";

const stats = [
  {
    label: "This Week",
    value: "32:15",
    bgColor: "bg-blue-100",
  },
  {
    label: "This Month",
    value: "144:30",
    bgColor: "bg-green-100",
  },
  {
    label: "Overtime",
    value: "12:30",
    bgColor: "bg-purple-100",
  },
  {
    label: "Attendance Rate",
    value: "96%",
    bgColor: "bg-yellow-100",
  },
];

const QuickStats = () => (
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
    {stats.map((stat, idx) => (
      <div
        key={stat.label}
        className="bg-white rounded-lg shadow-xl p-6 flex items-center justify-between"
      >
        <div>
          <p className="text-sm text-gray-600">{stat.label}</p>
          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
        </div>
        <div
          className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}
        ></div>
      </div>
    ))}
  </div>
);

export default QuickStats;
