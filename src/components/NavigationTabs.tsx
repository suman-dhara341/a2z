// components/NavigationTabs.js
import React from "react";
import AttendanceTable from "./AttendanceTable";
import TeamView from "./TeamView";
import Reports from "./Reports";
import ScheduleTab from "./ScheduleTab";
// import AttendanceTab from "./AttendanceTab";
// import ScheduleTab from "./ScheduleTab";
// import ReportsTab from "./ReportsTab";
// import TeamTab from "./TeamTab";

const NavigationTabs = ({ activeTab, setActiveTab }) => (
  <div className="bg-white rounded-xl shadow-lg mb-6">
    <div className="border-b border-gray-200">
      <nav className="flex space-x-8 px-6">
        {["attendance", "schedule", "reports", "team"].map((tab) => (
          <button
            key={tab}
            className={`tab-btn border-b-2 ${
              activeTab === tab
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            } py-4 px-1 text-sm font-medium`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}{" "}
            {tab === "attendance" ? "Records" : ""}
          </button>
        ))}
      </nav>
    </div>
    {activeTab === "attendance" && <AttendanceTable />}
    {activeTab === "schedule" && <ScheduleTab />}
    {activeTab === "reports" && <Reports />}
    {activeTab === "team" && <TeamView />}
  </div>
);

export default NavigationTabs;
