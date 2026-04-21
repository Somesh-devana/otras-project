import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, FileText, ChevronRight } from 'lucide-react';

const Tests = () => {
  const navigate = useNavigate();
  
  const tests = [
    {
      id: 1,
      title: "Career Intelligence Test",
      level: "All Levels",
      levelColor: "bg-blue-100 text-blue-700",
      description: "Assess your overall aptitude, reasoning, and general awareness. Determines your OTRAS Readiness Index.",
      duration: "60 min",
      questions: 100,
      path: "/tests/career-intelligence",
      testId: "CIT-2026-01"
    },
    {
      id: 2,
      title: "Tier 1 Readiness Test",
      level: "Intermediate",
      levelColor: "bg-green-100 text-green-700",
      description: "Comprehensive test covering GK, Quant, English, and Reasoning aligned with Tier 1 exam patterns.",
      duration: "45 min",
      questions: 75,
      path: "/tests/tier-1",
      testId: "T1-2026-01"
    },
    {
      id: 3,
      title: "Tier 2 Subject Test",
      level: "Advanced",
      levelColor: "bg-purple-100 text-purple-700",
      description: "Deep-dive subject-specific test for advanced exam preparation. Focus on your target exam.",
      duration: "90 min",
      questions: 120,
      path: "/tests/tier-2",
      testId: "T2-2026-01"
    }
  ];

  const handleStartTest = (test) => {
    // Store test info in localStorage before navigating
    localStorage.setItem("currentTestId", test.testId);
    localStorage.setItem("currentTestTitle", test.title);
    localStorage.setItem("currentTestDuration", test.duration);
    localStorage.setItem("currentTestQuestions", test.questions);
    
    // Navigate to the attempt page with the test ID as a URL parameter
    navigate(`/attempt/${test.id}`);
  };

  return (
    <div className="max-w-4xl px-4 py-6 mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Readiness Tests</h1>
        <p className="mt-1 text-sm text-slate-500">
          Take a test to determine your OTRAS Readiness Index and get personalized feedback.
        </p>
      </div>

      {/* Tests List */}
      <div className="space-y-4">
        {tests.map((test) => (
          <div 
            key={test.id} 
            className="p-5 transition-shadow bg-white border border-slate-200 rounded-xl hover:shadow-md"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              {/* Left Section */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h2 className="text-lg font-semibold text-slate-800">
                    {test.title}
                  </h2>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${test.levelColor}`}>
                    {test.level}
                  </span>
                </div>
                
                <p className="mb-3 text-sm text-slate-600">
                  {test.description}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {test.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    {test.questions} questions
                  </span>
                </div>
              </div>

              {/* Right Section - Button */}
              <div className="flex items-center">
                <button
                  onClick={() => handleStartTest(test)}
                  className="inline-flex items-center gap-1 px-5 py-2 text-sm font-medium text-blue-600 transition-colors rounded-lg bg-blue-50 hover:bg-blue-100"
                >
                  Start Test
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tests;