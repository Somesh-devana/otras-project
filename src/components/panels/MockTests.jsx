import React from 'react';
import { Clock, FileText, Grid, Target } from 'lucide-react';

const MockTests = () => {
  const mockTest = {
    title: "Full Length Mock Test",
    description: "Simulates real exam conditions with section-wise timer, 5 sections, and rank after submission.",
    questions: 100,
    duration: 60,
    sections: 4,
    marking: "+1 / -0.25"
  };

  return (
    <div className="max-w-4xl px-4 py-6 mx-auto">
      {/* Test Card */}
      <div className="overflow-hidden bg-white border shadow-sm border-slate-200 rounded-2xl">
        {/* Colored Header Bar */}
        <div className="h-2 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
        
        <div className="p-6">
          {/* Title */}
          <h1 className="mb-2 text-2xl font-bold text-slate-800">{mockTest.title}</h1>
          
          {/* Description */}
          <p className="mb-6 text-sm text-slate-600">{mockTest.description}</p>

          {/* Test Details Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6 sm:grid-cols-4">
            {/* Questions */}
            <div className="p-4 text-center bg-slate-50 rounded-xl">
              <FileText className="w-5 h-5 mx-auto mb-2 text-blue-600" />
              <div className="text-xl font-bold text-slate-800">{mockTest.questions}</div>
              <div className="text-xs text-slate-500">Questions</div>
            </div>

            {/* Duration */}
            <div className="p-4 text-center bg-slate-50 rounded-xl">
              <Clock className="w-5 h-5 mx-auto mb-2 text-blue-600" />
              <div className="text-xl font-bold text-slate-800">{mockTest.duration}</div>
              <div className="text-xs text-slate-500">Duration (min)</div>
            </div>

            {/* Sections */}
            <div className="p-4 text-center bg-slate-50 rounded-xl">
              <Grid className="w-5 h-5 mx-auto mb-2 text-blue-600" />
              <div className="text-xl font-bold text-slate-800">{mockTest.sections}</div>
              <div className="text-xs text-slate-500">Sections</div>
            </div>

            {/* Marking */}
            <div className="p-4 text-center bg-slate-50 rounded-xl">
              <Target className="w-5 h-5 mx-auto mb-2 text-blue-600" />
              <div className="text-xl font-bold text-slate-800">{mockTest.marking}</div>
              <div className="text-xs text-slate-500">Marking</div>
            </div>
          </div>

          {/* Start Button */}
          <button className="w-full py-4 text-sm font-semibold text-white transition-colors bg-blue-600 rounded-xl hover:bg-blue-700 sm:text-base">
            Start Mock Test
          </button>
        </div>
      </div>

      {/* Additional Info (Optional - can be removed if not needed) */}
      <div className="mt-4 text-xs text-center text-slate-400">
        <p>• Section-wise timer • Real exam simulation • All India Rank after submission</p>
      </div>
    </div>
  );
};

export default MockTests;