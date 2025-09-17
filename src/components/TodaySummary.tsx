// components/TodaySummary.js
import React from "react";

const TodaySummary = ({ clockInTime, clockOutTime, hoursWorked }) => (
  <div className="lg:col-span-2 col-span-1 h-f">
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Today's Summary
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
            <span className="text-blue-600 text-xl">⏰</span>
          </div>
          <p className="text-sm text-gray-600">Clock In</p>
          <p className="text-lg font-bold text-gray-900">{clockInTime}</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-2">
            <span className="text-red-600 text-xl">⏰</span>
          </div>
          <p className="text-sm text-gray-600">Clock Out</p>
          <p className="text-lg font-bold text-gray-900">{clockOutTime}</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
            <span className="text-green-600 text-xl">🕒</span>
          </div>
          <p className="text-sm text-gray-600">Hours Worked</p>
          <p className="text-lg font-bold text-gray-900">{hoursWorked}</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
            <span className="text-yellow-600 text-xl">☕</span>
          </div>
          <p className="text-sm text-gray-600">Break Time</p>
          <p className="text-lg font-bold text-gray-900">0:30</p>
        </div>
      </div>
    </div>
  </div>
);

export default TodaySummary;
