// TextAttempt.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  Flag,
  HelpCircle,
  Send,
  Menu
} from "lucide-react";

const QUESTIONS = [
  {
    id: 1,
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    answer: "Delhi",
    explanation: "Delhi is the capital of India. It is officially known as the National Capital Territory of Delhi.",
    subject: "General Knowledge",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    answer: "4",
    explanation: "Basic arithmetic: 2 + 2 equals 4.",
    subject: "Mathematics",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "Which is a programming language?",
    options: ["HTML", "CSS", "JavaScript", "Figma"],
    answer: "JavaScript",
    explanation: "JavaScript is a programming language. HTML and CSS are markup languages, Figma is a design tool.",
    subject: "Computer Science",
    difficulty: "Medium"
  }
];

export default function TextAttempt() {
  const navigate = useNavigate();
  
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState([]);
  const [showPalette, setShowPalette] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // Get test ID from localStorage
  const testId = localStorage.getItem("currentTestId");
  console.log("Test ID from localStorage:", testId);

  // Timer
  useEffect(() => {
    console.log("Timer started");
    if (timeLeft === 0) {
      handleSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => {
      console.log("Timer cleaned up");
      clearInterval(timer);
    };
  }, [timeLeft]);

  const handleSelect = (option) => {
    console.log("Option selected:", option);
    setAnswers({ ...answers, [current]: option });
  };

  const toggleMarkForReview = () => {
    console.log("Toggle mark for review:", current);
    if (markedForReview.includes(current)) {
      setMarkedForReview(markedForReview.filter(q => q !== current));
    } else {
      setMarkedForReview([...markedForReview, current]);
    }
  };

  const handleSubmit = () => {
    console.log("Submitting test...");
    
    // Calculate score
    let correctCount = 0;
    QUESTIONS.forEach((q, index) => {
      if (answers[index] === q.answer) correctCount++;
    });
    
    const scoreData = {
      correct: correctCount,
      total: QUESTIONS.length,
      percentage: Math.round((correctCount / QUESTIONS.length) * 100),
      answers: answers,
      questions: QUESTIONS,
      testId: testId,
      timestamp: new Date().toISOString(),
      timeSpent: 300 - timeLeft
    };
    
    console.log("Score data:", scoreData);
    localStorage.setItem("lastTestScore", JSON.stringify(scoreData));
    
    // Navigate to result page with the score data
    navigate('/result', { state: { scoreData: scoreData } });
  };

  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (timeLeft < 60) return "text-red-600";
    if (timeLeft < 120) return "text-orange-600";
    return "text-green-600";
  };

  // Safety check - if no question, show loading
  if (!QUESTIONS || QUESTIONS.length === 0) {
    return <div className="p-8 text-center">Loading questions...</div>;
  }

  const question = QUESTIONS[current];
  const progress = ((current + 1) / QUESTIONS.length) * 100;
  const answeredCount = Object.keys(answers).length;
  const remainingCount = QUESTIONS.length - answeredCount;

  return (
    <div className="p-4 mx-auto max-w-7xl sm:p-6">
      <div className="space-y-4">
        {/* Simple header for debugging */}
        <div className="p-4 text-white bg-blue-600 rounded-xl">
          <h2 className="text-xl font-bold">Test Mode</h2>
          <p>Question {current + 1} of {QUESTIONS.length}</p>
        </div>

        {/* Header */}
        <div className="p-4 bg-white border shadow-sm rounded-xl border-slate-200">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Test Info */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h1 className="font-bold text-slate-800">Readiness Test</h1>
                <p className="text-xs text-slate-500">ID: {testId || "CIT-2026"}</p>
              </div>
            </div>

            {/* Timer and Controls */}
            <div className="flex items-center gap-3">
              {/* Timer */}
              <div className={`flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-lg font-mono font-bold ${getTimeColor()}`}>
                <Clock className="w-4 h-4" />
                {formatTime()}
              </div>

              {/* Question Palette Toggle (Mobile) */}
              <button
                onClick={() => setShowPalette(!showPalette)}
                className="p-2 transition-colors rounded-lg lg:hidden hover:bg-slate-100"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1 text-xs text-slate-500">
              <span>Progress</span>
              <span>{current + 1} of {QUESTIONS.length} Questions</span>
            </div>
            <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
              <div 
                className="h-full transition-all duration-300 bg-blue-600 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 mt-4 text-sm text-center">
            <div className="p-2 rounded-lg bg-green-50">
              <p className="text-xs text-green-600">Answered</p>
              <p className="font-bold text-green-700">{answeredCount}</p>
            </div>
            <div className="p-2 rounded-lg bg-yellow-50">
              <p className="text-xs text-yellow-600">Marked</p>
              <p className="font-bold text-yellow-700">{markedForReview.length}</p>
            </div>
            <div className="p-2 rounded-lg bg-slate-50">
              <p className="text-xs text-slate-600">Remaining</p>
              <p className="font-bold text-slate-700">{remainingCount}</p>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="p-6 bg-white border shadow-sm rounded-xl border-slate-200">
          {/* Question Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-full">
                Q{current + 1}
              </span>
              <span className="px-3 py-1 text-sm font-medium text-purple-700 bg-purple-100 rounded-full">
                {question.subject}
              </span>
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                question.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                question.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {question.difficulty}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleMarkForReview}
                className={`p-2 rounded-lg transition-colors ${
                  markedForReview.includes(current)
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
                title="Mark for Review"
              >
                <Flag className="w-5 h-5" />
              </button>
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className={`p-2 rounded-lg transition-colors ${
                  showExplanation
                    ? 'bg-blue-100 text-blue-700'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
                title="Show Explanation"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Question */}
          <h2 className="mb-6 text-lg font-semibold text-slate-800">
            {question.question}
          </h2>

          {/* Options */}
          <div className="mb-6 space-y-3">
            {question.options.map((option, idx) => {
              const isSelected = answers[current] === option;
              
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(option)}
                  className={`w-full p-4 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                      : 'bg-white hover:bg-blue-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${
                      isSelected
                        ? 'bg-white text-blue-600'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {isSelected && <CheckCircle className="w-5 h-5 text-white" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="p-4 mb-4 border border-blue-200 bg-blue-50 rounded-xl">
              <h3 className="flex items-center gap-2 mb-2 font-medium text-blue-800">
                <HelpCircle className="w-4 h-4" />
                Explanation
              </h3>
              <p className="text-sm text-blue-700">{question.explanation}</p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4 mt-6 border-t border-slate-100">
            <button
              disabled={current === 0}
              onClick={() => setCurrent(current - 1)}
              className="flex items-center gap-2 px-4 py-2 transition-colors rounded-lg bg-slate-100 text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-200"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex gap-2">
              {current === QUESTIONS.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-2 px-6 py-2 text-white transition-colors bg-green-600 rounded-lg hover:bg-green-700"
                >
                  <Send className="w-4 h-4" />
                  Submit
                </button>
              ) : (
                <button
                  onClick={() => setCurrent(current + 1)}
                  className="flex items-center gap-2 px-6 py-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Simple Question Palette */}
        <div className="p-4 bg-white border shadow-sm rounded-xl border-slate-200">
          <h3 className="mb-3 font-semibold text-slate-800">Quick Navigation</h3>
          <div className="flex flex-wrap gap-2">
            {QUESTIONS.map((_, idx) => {
              let bgColor = "bg-slate-100 hover:bg-slate-200 text-slate-700";
              if (idx === current) bgColor = "bg-blue-600 text-white hover:bg-blue-700";
              else if (markedForReview.includes(idx)) bgColor = "bg-yellow-500 text-white hover:bg-yellow-600";
              else if (answers[idx] !== undefined) bgColor = "bg-green-500 text-white hover:bg-green-600";
              
              return (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`w-10 h-10 rounded-lg font-medium transition-colors ${bgColor}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}