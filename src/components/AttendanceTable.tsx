// components/AttendanceTable.js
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

const attendanceData = [
  {
    date: "Today",
    clockIn: "09:00 AM",
    clockOut: "--:--",
    break: "0:30",
    totalHours: "--:--",
    status: { label: "Active", color: "bg-green-100 text-green-800" },
  },
  {
    date: "Yesterday",
    clockIn: "08:45 AM",
    clockOut: "05:30 PM",
    break: "1:00",
    totalHours: "7:45",
    status: { label: "Complete", color: "bg-blue-100 text-blue-800" },
  },
  {
    date: "Dec 18, 2024",
    clockIn: "09:15 AM",
    clockOut: "05:45 PM",
    break: "0:45",
    totalHours: "7:45",
    status: { label: "Late", color: "bg-yellow-100 text-yellow-800" },
  },
  {
    date: "Dec 17, 2024",
    clockIn: "08:30 AM",
    clockOut: "05:15 PM",
    break: "1:15",
    totalHours: "7:30",
    status: { label: "Complete", color: "bg-blue-100 text-blue-800" },
  },
];

const AttendanceTable = () => (
  <div className="space-y-6">
    {/* Attendance Table Section */}
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Recent Attendance
        </h3>
        <div className="flex space-x-3">
          <input
            type="date"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm">
            Export
          </button>
        </div>
      </div>
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Clock In
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Clock Out
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Break
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Hours
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {attendanceData.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {row.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {row.clockIn}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {row.clockOut}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {row.break}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {row.totalHours}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${row.status.color}`}
                  >
                    {row.status.label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    {/* Quick Stats Section */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {stats.map((stat, idx) => (
        <div
          key={stat.label}
          className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-between hover:shadow-xl transition-shadow"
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
  </div>
);

export default AttendanceTable;
