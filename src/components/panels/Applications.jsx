import React, { useState } from 'react';
import { Plus, Edit2 } from 'lucide-react';

const ApplicationTracker = () => {
  const [applications, setApplications] = useState([
    {
      id: 1,
      examName: "SSC CGL 2026",
      status: "Applied",
      attemptNo: 2,
      result: "Awaited"
    },
    {
      id: 2,
      examName: "IBPS PO 2026",
      status: "Draft",
      attemptNo: 1,
      result: "-"
    },
    {
      id: 3,
      examName: "UPSC Prelims",
      status: "Applied",
      attemptNo: 3,
      result: "Qualified"
    },
    {
      id: 4,
      examName: "RRB NTPC",
      status: "Applied",
      attemptNo: 1,
      result: "Not Selected"
    }
  ]);

  const getStatusColor = (status) => {
    switch(status) {
      case "Applied":
        return "bg-green-100 text-green-700";
      case "Draft":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getResultColor = (result) => {
    switch(result) {
      case "Qualified":
        return "text-green-600 font-medium";
      case "Not Selected":
        return "text-red-600 font-medium";
      case "Awaited":
        return "text-orange-600 font-medium";
      default:
        return "text-slate-400";
    }
  };

  const handleAddApplication = () => {
    // Placeholder for add application functionality
    alert("Add Application functionality will be implemented here");
  };

  const handleEdit = (id) => {
    // Placeholder for edit functionality
    alert(`Edit application ${id}`);
  };

  return (
    <div className="max-w-6xl px-4 py-6 mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Application Tracker</h1>
      </div>

      {/* Table */}
      <div className="overflow-hidden bg-white border shadow-sm border-slate-200 rounded-xl">
        <table className="w-full">
          {/* Table Header */}
          <thead className="border-b bg-slate-50 border-slate-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-left text-slate-600">Exam Name</th>
              <th className="px-6 py-4 text-sm font-semibold text-left text-slate-600">Status</th>
              <th className="px-6 py-4 text-sm font-semibold text-left text-slate-600">Attempt No.</th>
              <th className="px-6 py-4 text-sm font-semibold text-left text-slate-600">Result</th>
              <th className="px-6 py-4 text-sm font-semibold text-left text-slate-600">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-200">
            {applications.map((app) => (
              <tr key={app.id} className="transition-colors hover:bg-slate-50">
                <td className="px-6 py-4 text-sm font-medium text-slate-800">
                  {app.examName}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {app.attemptNo}
                </td>
                <td className="px-6 py-4">
                  <span className={`text-sm ${getResultColor(app.result)}`}>
                    {app.result}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleEdit(app.id)}
                    className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer with Add Button */}
        <div className="px-6 py-4 border-t bg-slate-50 border-slate-200">
          <button
            onClick={handleAddApplication}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 transition-colors rounded-lg hover:text-blue-700 hover:bg-blue-100"
          >
            <Plus className="w-5 h-5" />
            Add Application
          </button>
        </div>
      </div>
      
    </div>
  );
};

export default ApplicationTracker;