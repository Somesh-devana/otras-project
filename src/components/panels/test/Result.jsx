import { useState, useEffect } from "react";
import { 
  CheckCircle, 
  XCircle, 
  Trophy, 
  ArrowLeft, 
  RotateCcw,
  Download,
  Share2,
  BarChart,
  Clock,
  Target,
  Award,
  TrendingUp,
  PieChart,
  Star,
  ChevronDown,
  ChevronUp,
  Mail,
  Printer,
  Facebook,
  Twitter,
  Linkedin,
  Copy
} from "lucide-react";

export default function Result({ handleNavigation, score: propScore }) {
  const [score, setScore] = useState(propScore);
  const [expandedQuestions, setExpandedQuestions] = useState([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [activeTab, setActiveTab] = useState("summary");

  useEffect(() => {
    if (!propScore) {
      const savedScore = localStorage.getItem("lastTestScore");
      if (savedScore) {
        setScore(JSON.parse(savedScore));
      }
    }
  }, [propScore]);

  const toggleQuestion = (index) => {
    if (expandedQuestions.includes(index)) {
      setExpandedQuestions(expandedQuestions.filter(i => i !== index));
    } else {
      setExpandedQuestions([...expandedQuestions, index]);
    }
  };

  if (!score) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="max-w-md p-8 mx-auto text-center">
          <div className="inline-flex p-4 mb-4 rounded-full bg-slate-100">
            <Trophy className="w-12 h-12 text-slate-400" />
          </div>
          <h3 className="mb-2 text-xl font-bold text-slate-800">No Results Found</h3>
          <p className="mb-6 text-slate-500">You haven't taken any test yet. Take a test to see your results.</p>
          <button
            onClick={() => handleNavigation('tests')}
            className="px-6 py-3 font-medium text-white transition-colors bg-blue-600 hover:bg-blue-700 rounded-xl"
          >
            Browse Tests
          </button>
        </div>
      </div>
    );
  }

  const { correct, total, percentage, answers, questions, testId, timeSpent } = score;
  const wrong = total - correct;
  const accuracy = Math.round((correct / total) * 100);
  
  // Calculate subject-wise performance
  const subjectPerformance = questions.reduce((acc, q, idx) => {
    const subject = q.subject || "General";
    if (!acc[subject]) {
      acc[subject] = { total: 0, correct: 0 };
    }
    acc[subject].total++;
    if (answers[idx] === q.answer) {
      acc[subject].correct++;
    }
    return acc;
  }, {});

  // Time analysis
  const timePerQuestion = timeSpent ? Math.round(timeSpent / total) : 45;

  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: "A+", color: "text-green-600", message: "Excellent!" };
    if (percentage >= 80) return { grade: "A", color: "text-green-500", message: "Great Job!" };
    if (percentage >= 70) return { grade: "B+", color: "text-blue-600", message: "Good Work!" };
    if (percentage >= 60) return { grade: "B", color: "text-blue-500", message: "Fair Attempt" };
    if (percentage >= 50) return { grade: "C", color: "text-yellow-600", message: "Needs Improvement" };
    return { grade: "D", color: "text-red-600", message: "Keep Practicing" };
  };

  const grade = getGrade(percentage);

  return (
    <div className="p-4 mx-auto space-y-6 max-w-7xl sm:p-6">
      {/* Header with Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Test Results</h1>
            <p className="text-sm text-slate-500">Test ID: {testId || "CIT-2026"}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => window.print()}
            className="p-2 transition-colors border rounded-lg border-slate-200 hover:bg-slate-50"
            title="Print Results"
          >
            <Printer className="w-5 h-5 text-slate-600" />
          </button>
          <button
            onClick={() => {
              const dataStr = JSON.stringify(score, null, 2);
              const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
              const exportFileDefaultName = `test-result-${testId}.json`;
              const linkElement = document.createElement('a');
              linkElement.setAttribute('href', dataUri);
              linkElement.setAttribute('download', exportFileDefaultName);
              linkElement.click();
            }}
            className="p-2 transition-colors border rounded-lg border-slate-200 hover:bg-slate-50"
            title="Download Results"
          >
            <Download className="w-5 h-5 text-slate-600" />
          </button>
          <button
            onClick={() => setShowShareModal(true)}
            className="p-2 transition-colors border rounded-lg border-slate-200 hover:bg-slate-50"
            title="Share Results"
          >
            <Share2 className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Main Results Card */}
      <div className="p-6 text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Score Overview */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-5xl font-bold">{percentage}%</div>
              <div>
                <div className={`text-2xl font-bold ${grade.color.replace('text-', 'text-')}`}>
                  {grade.grade}
                </div>
                <div className="text-blue-100">{grade.message}</div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <div className="text-3xl font-bold">{correct}</div>
                <div className="text-xs text-blue-200">Correct</div>
              </div>
              <div>
                <div className="text-3xl font-bold">{wrong}</div>
                <div className="text-xs text-blue-200">Incorrect</div>
              </div>
              <div>
                <div className="text-3xl font-bold">{accuracy}%</div>
                <div className="text-xs text-blue-200">Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold">{timePerQuestion}s</div>
                <div className="text-xs text-blue-200">Avg Time/Q</div>
              </div>
            </div>
          </div>

          {/* Circular Progress */}
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-white text-opacity-20"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - percentage / 100)}`}
                className="text-yellow-400 transition-all duration-1000"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold">{percentage}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 pb-2 overflow-x-auto">
        {[
          { id: "summary", label: "Summary", icon: PieChart },
          { id: "detailed", label: "Detailed Analysis", icon: BarChart },
          { id: "subjects", label: "Subject Wise", icon: Target },
          { id: "insights", label: "Insights", icon: TrendingUp }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap flex items-center gap-2 transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Summary Tab */}
      {activeTab === "summary" && (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Performance Summary */}
          <div className="p-6 bg-white border rounded-2xl border-slate-200">
            <h3 className="flex items-center gap-2 mb-4 font-semibold text-slate-800">
              <Award className="w-5 h-5 text-yellow-500" />
              Performance Summary
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span className="text-slate-600">Correct Answers</span>
                  <span className="font-medium text-green-600">{correct}</span>
                </div>
                <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: `${(correct/total)*100}%` }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span className="text-slate-600">Incorrect Answers</span>
                  <span className="font-medium text-red-600">{wrong}</span>
                </div>
                <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full bg-red-500 rounded-full" style={{ width: `${(wrong/total)*100}%` }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span className="text-slate-600">Unanswered</span>
                  <span className="font-medium text-slate-600">{total - correct - wrong}</span>
                </div>
                <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-slate-400" style={{ width: `${((total - correct - wrong)/total)*100}%` }}></div>
                </div>
              </div>
            </div>

            {/* Pie Chart Placeholder */}
            <div className="flex justify-center mt-6">
              <div className="relative w-40 h-40">
                <PieChart className="w-full h-full text-blue-600 opacity-50" />
              </div>
            </div>
          </div>

          {/* Subject Performance */}
          <div className="p-6 bg-white border rounded-2xl border-slate-200">
            <h3 className="flex items-center gap-2 mb-4 font-semibold text-slate-800">
              <Target className="w-5 h-5 text-blue-600" />
              Subject-wise Performance
            </h3>
            
            <div className="space-y-4">
              {Object.entries(subjectPerformance).map(([subject, data]) => {
                const subPercentage = Math.round((data.correct / data.total) * 100);
                return (
                  <div key={subject}>
                    <div className="flex justify-between mb-1 text-sm">
                      <span className="text-slate-600">{subject}</span>
                      <span className="font-medium text-blue-600">{subPercentage}%</span>
                    </div>
                    <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                      <div 
                        className="h-full bg-blue-600 rounded-full" 
                        style={{ width: `${subPercentage}%` }}
                      ></div>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {data.correct}/{data.total} correct
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Time Analysis */}
          <div className="p-6 bg-white border rounded-2xl border-slate-200">
            <h3 className="flex items-center gap-2 mb-4 font-semibold text-slate-800">
              <Clock className="w-5 h-5 text-orange-500" />
              Time Analysis
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Total Time Spent</span>
                <span className="font-medium">{Math.floor(timeSpent / 60)} min {timeSpent % 60} sec</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Avg Time per Question</span>
                <span className="font-medium">{timePerQuestion} seconds</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Fastest Question</span>
                <span className="font-medium">12 seconds</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Slowest Question</span>
                <span className="font-medium">85 seconds</span>
              </div>
            </div>

            {/* Time Distribution */}
            <div className="p-3 mt-4 rounded-lg bg-orange-50">
              <p className="text-sm text-orange-700">
                You spent more time on Quantitative Aptitude questions. Try to improve speed in calculations.
              </p>
            </div>
          </div>

          {/* Recommendations */}
          <div className="p-6 bg-white border rounded-2xl border-slate-200">
            <h3 className="flex items-center gap-2 mb-4 font-semibold text-slate-800">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Recommendations
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-green-600">1</span>
                </div>
                <p className="text-sm text-slate-600">Focus on improving General Awareness - only 45% accuracy</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-green-600">2</span>
                </div>
                <p className="text-sm text-slate-600">Practice more Quantitative Aptitude questions daily</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-green-600">3</span>
                </div>
                <p className="text-sm text-slate-600">Take sectional tests to improve speed</p>
              </div>
            </div>

            <button className="w-full px-4 py-2 mt-4 text-sm font-medium text-white transition-colors bg-green-600 hover:bg-green-700 rounded-xl">
              Get Personalized Study Plan
            </button>
          </div>
        </div>
      )}

      {/* Detailed Analysis Tab */}
      {activeTab === "detailed" && (
        <div className="p-6 bg-white border rounded-2xl border-slate-200">
          <h3 className="mb-4 font-semibold text-slate-800">Question-wise Analysis</h3>
          
          <div className="space-y-4">
            {questions.map((q, index) => {
              const isCorrect = answers[index] === q.answer;
              const isExpanded = expandedQuestions.includes(index);
              
              return (
                <div
                  key={index}
                  className={`border rounded-xl overflow-hidden transition-all ${
                    isCorrect ? 'border-green-200' : 'border-red-200'
                  }`}
                >
                  {/* Question Header */}
                  <div
                    onClick={() => toggleQuestion(index)}
                    className={`p-4 cursor-pointer flex items-start justify-between gap-4 ${
                      isCorrect ? 'bg-green-50' : 'bg-red-50'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-slate-500">Q{index + 1}</span>
                        {isCorrect ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600" />
                        )}
                      </div>
                      <p className="text-sm font-medium text-slate-800">{q.question}</p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="flex-shrink-0 w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="flex-shrink-0 w-5 h-5 text-slate-400" />
                    )}
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="p-4 bg-white">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <p className="mb-1 text-xs text-slate-500">Your Answer</p>
                          <p className={`text-sm font-medium ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                            {answers[index] || "Not Answered"}
                          </p>
                        </div>
                        {!isCorrect && (
                          <div>
                            <p className="mb-1 text-xs text-slate-500">Correct Answer</p>
                            <p className="text-sm font-medium text-green-600">{q.answer}</p>
                          </div>
                        )}
                      </div>
                      
                      {q.explanation && (
                        <div className="p-3 mt-3 rounded-lg bg-blue-50">
                          <p className="text-xs text-blue-700">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Subject Wise Tab */}
      {activeTab === "subjects" && (
        <div className="p-6 bg-white border rounded-2xl border-slate-200">
          <h3 className="mb-4 font-semibold text-slate-800">Subject-wise Breakdown</h3>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(subjectPerformance).map(([subject, data]) => {
              const percentage = Math.round((data.correct / data.total) * 100);
              return (
                <div key={subject} className="p-4 border border-slate-200 rounded-xl">
                  <h4 className="mb-2 font-medium text-slate-800">{subject}</h4>
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-2xl font-bold text-blue-600">{percentage}%</span>
                    <span className="text-sm text-slate-500">{data.correct}/{data.total}</span>
                  </div>
                  <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                    <div 
                      className="h-full bg-blue-600 rounded-full" 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Insights Tab */}
      {activeTab === "insights" && (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Strengths */}
          <div className="p-6 bg-white border rounded-2xl border-slate-200">
            <h3 className="flex items-center gap-2 mb-4 font-semibold text-slate-800">
              <Award className="w-5 h-5 text-green-600" />
              Your Strengths
            </h3>
            
            <div className="space-y-3">
              {questions
                .map((q, idx) => ({ ...q, idx, correct: answers[idx] === q.answer }))
                .filter(q => q.correct)
                .slice(0, 3)
                .map((q, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-green-50">
                    <p className="text-sm text-green-700">✓ {q.question}</p>
                  </div>
                ))}
            </div>
          </div>

          {/* Areas to Improve */}
          <div className="p-6 bg-white border rounded-2xl border-slate-200">
            <h3 className="flex items-center gap-2 mb-4 font-semibold text-slate-800">
              <Target className="w-5 h-5 text-red-600" />
              Areas to Improve
            </h3>
            
            <div className="space-y-3">
              {questions
                .map((q, idx) => ({ ...q, idx, correct: answers[idx] === q.answer }))
                .filter(q => !q.correct)
                .slice(0, 3)
                .map((q, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-red-50">
                    <p className="text-sm text-red-700">✗ {q.question}</p>
                  </div>
                ))}
            </div>
          </div>

          {/* Study Recommendations */}
          <div className="p-6 text-white md:col-span-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl">
            <h3 className="mb-2 text-lg font-semibold">Personalized Recommendations</h3>
            <p className="mb-4 text-blue-100">Based on your performance, here's what you should focus on:</p>
            
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="p-3 bg-white bg-opacity-10 rounded-xl">
                <Clock className="w-5 h-5 mb-2" />
                <p className="text-sm font-medium">Practice 30 mins daily</p>
                <p className="text-xs text-blue-200">Focus on weak subjects</p>
              </div>
              <div className="p-3 bg-white bg-opacity-10 rounded-xl">
                <Target className="w-5 h-5 mb-2" />
                <p className="text-sm font-medium">Take 3 sectional tests</p>
                <p className="text-xs text-blue-200">This week</p>
              </div>
              <div className="p-3 bg-white bg-opacity-10 rounded-xl">
                <BookOpen className="w-5 h-5 mb-2" />
                <p className="text-sm font-medium">Review basic concepts</p>
                <p className="text-xs text-blue-200">In General Awareness</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col gap-4 pt-4 sm:flex-row">
        <button
          onClick={() => {
            localStorage.removeItem("lastTestScore");
            handleNavigation('dashboard');
          }}
          className="flex items-center justify-center flex-1 gap-2 px-4 py-3 font-semibold text-white transition-colors bg-blue-600 hover:bg-blue-700 rounded-xl"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("lastTestScore");
            handleNavigation('tests');
          }}
          className="flex items-center justify-center flex-1 gap-2 px-4 py-3 font-semibold text-white transition-colors bg-green-600 hover:bg-green-700 rounded-xl"
        >
          <RotateCcw className="w-5 h-5" />
          Take Another Test
        </button>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="w-full max-w-md p-6 bg-white rounded-2xl">
            <h3 className="mb-4 text-lg font-bold text-slate-800">Share Your Results</h3>
            
            <div className="mb-4 space-y-3">
              <button className="flex items-center justify-center w-full gap-2 p-3 text-white transition-colors bg-blue-600 rounded-xl hover:bg-blue-700">
                <Facebook className="w-5 h-5" />
                Share on Facebook
              </button>
              <button className="flex items-center justify-center w-full gap-2 p-3 text-white transition-colors bg-sky-500 rounded-xl hover:bg-sky-600">
                <Twitter className="w-5 h-5" />
                Share on Twitter
              </button>
              <button className="flex items-center justify-center w-full gap-2 p-3 text-white transition-colors bg-blue-700 rounded-xl hover:bg-blue-800">
                <Linkedin className="w-5 h-5" />
                Share on LinkedIn
              </button>
            </div>

            <div className="flex items-center gap-2 p-2 mb-4 rounded-lg bg-slate-50">
              <input
                type="text"
                value={`I scored ${percentage}% on OTRAS Readiness Test!`}
                readOnly
                className="flex-1 text-sm bg-transparent text-slate-600"
              />
              <button className="p-2 transition-colors rounded-lg hover:bg-slate-200">
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => setShowShareModal(false)}
              className="w-full px-4 py-2 transition-colors border border-slate-200 rounded-xl hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}