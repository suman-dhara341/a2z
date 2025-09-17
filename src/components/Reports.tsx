// components/Reports.js
import React, { useState } from "react";

const Reports = () => {
  const [selectedDocument, setSelectedDocument] = useState("");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");

  const handleSendDocument = (e) => {
    e.preventDefault();
    // Simulate sending document (in a real app, integrate with backend/API)
    alert(
      `Sending ${selectedDocument} to ${recipient} with message: ${message}`
    );
    // Reset form
    setSelectedDocument("");
    setRecipient("");
    setMessage("");
  };

  return (
    <div className="p-6">
      {/* HR Document Sending Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-4">
          HR Document Management
        </h4>
        <p className="text-sm text-gray-600 mb-6">
          As per best practices, HR can send documents like holiday payslips,
          attendance reports, and other records to employees. Use the form below
          to select and send documents.
        </p>
        <form onSubmit={handleSendDocument} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Document Type
            </label>
            <select
              value={selectedDocument}
              onChange={(e) => setSelectedDocument(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Choose document</option>
              <option value="Payslip">Payslip</option>
              <option value="Attendance Report">Attendance Report</option>
              <option value="Leave Balance Statement">
                Leave Balance Statement
              </option>
              <option value="Overtime Payment Slip">
                Overtime Payment Slip
              </option>
              <option value="Overtime Payment Slip">OD</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Recipient Email
            </label>
            <input
              type="email"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="employee@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message (Optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="3"
              placeholder="Add any notes or instructions"
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Send Document
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reports;
