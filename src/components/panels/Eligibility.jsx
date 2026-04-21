import { useState } from 'react';
import { CheckCircle, Clock, XCircle, ChevronRight } from 'lucide-react';

const Eligibility = () => {
  const [checked, setChecked] = useState(false);
  const [activeTab, setActiveTab] = useState('eligible');

  // Mock user data - replace with your auth context
  const user = {
    name: 'Somesh Devana',
    education: 'Pursuing Graduation',
    state: 'Andhra Pradesh',
    otrasId: 'OTRAS-2024-37828'
  };

  const ELIGIBLE = [
    { name: 'SSC CGL 2026', reason: 'Matches graduation requirement + age criteria', type: 'Central' },
    { name: 'IBPS PO 2026', reason: 'Graduate with valid age range (20-30)', type: 'Central' },
    { name: 'Maharashtra PSC', reason: 'Maharashtra domicile + graduation complete', type: 'State' },
    { name: 'RRB NTPC', reason: '12th pass + age within 18-33', type: 'Central' },
  ];

  const ALMOST = [
    { name: 'UPSC Civil Services', reason: 'Age requirement met; need to verify attempt count limit', type: 'Central' },
    { name: 'TNPSC Group 1', reason: 'Tamil Nadu domicile required — update your profile', type: 'State' },
  ];

  const NOT_ELIGIBLE = [
    { name: 'UP PCS 2026', reason: 'Requires UP domicile certificate; current state: Maharashtra', type: 'State' },
    { name: 'KPSC KAS', reason: 'Age exceeds maximum limit of 35 years for this exam', type: 'State' },
  ];

  const TABS = [
    { id: 'eligible', label: 'Eligible', count: ELIGIBLE.length, icon: CheckCircle, color: 'green' },
    { id: 'almost', label: 'Almost Eligible', count: ALMOST.length, icon: Clock, color: 'yellow' },
    { id: 'not', label: 'Not Eligible', count: NOT_ELIGIBLE.length, icon: XCircle, color: 'red' },
  ];

  const DATA = { eligible: ELIGIBLE, almost: ALMOST, not: NOT_ELIGIBLE };

  return (
    <div className="max-w-4xl px-4 py-6 mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <CheckCircle className="w-6 h-6 text-blue-600" />
        <h1 className="text-2xl font-bold text-slate-800">Eligibility Checker</h1>
      </div>

      {!checked ? (
        /* Initial State - Matches Screenshot */
        <div className="p-6 bg-white border shadow-sm border-slate-200 rounded-xl">
          {/* Profile Summary */}
          <div className="mb-4 space-y-2">
            <div className="text-slate-700">
              <span className="font-medium">Name:</span> {user.name}
            </div>
            <div className="text-slate-700">
              <span className="font-medium">Education:</span> {user.education}
            </div>
            <div className="text-slate-700">
              <span className="font-medium">State:</span> {user.state}
            </div>
            <div className="text-slate-700">
              <span className="font-medium">OTRAS ID:</span> {user.otrasId}
            </div>
          </div>

          {/* Description */}
          <p className="mb-4 text-sm text-slate-600">
            We will match your profile against 200+ government exams instantly.
          </p>

          {/* Button */}
          <button
            onClick={() => setChecked(true)}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Check Eligibility
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* Results State */
        <>
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {TABS.map(({ id, label, count, icon: Icon, color }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === id
                    ? color === 'green'
                      ? 'bg-green-100 text-green-700'
                      : color === 'yellow'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                <span className={`px-1.5 py-0.5 text-xs rounded-full ${
                  activeTab === id
                    ? 'bg-white bg-opacity-30'
                    : 'bg-slate-200'
                }`}>
                  {count}
                </span>
              </button>
            ))}
          </div>

          {/* Exam List */}
          <div className="space-y-3">
            {DATA[activeTab].map((exam) => (
              <div
                key={exam.name}
                className="p-4 transition-shadow bg-white border border-slate-200 rounded-xl hover:shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-800">{exam.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">{exam.reason}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 ml-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      exam.type === 'Central' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {exam.type}
                    </span>
                    {activeTab === 'eligible' && (
                      <button className="px-4 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                        Apply
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Eligibility;