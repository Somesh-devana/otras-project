import React, { useState } from 'react';
import { Star } from 'lucide-react';

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');
  const [suggestions, setSuggestions] = useState('');

  const questions = [
    {
      id: 1,
      question: "How accurate was your Readiness Assessment?",
      type: "rating"
    },
    {
      id: 2,
      question: "Was the eligibility check result correct for your profile?",
      type: "options",
      options: ["Yes, completely", "Mostly yes", "Partially", "No, it was wrong"]
    },
    {
      id: 3,
      question: "Would you use a centralized exam profile for all government exams?",
      type: "options",
      options: ["Definitely yes", "Probably yes", "Not sure", "No"]
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle feedback submission
    console.log({ rating, q1, q2, q3, suggestions });
    alert('Thank you for your feedback!');
  };

  return (
    <div className="max-w-3xl px-4 py-6 mx-auto">
      {/* Header */}
      <h1 className="mb-2 text-2xl font-bold text-slate-800">Share Your Feedback</h1>
      <p className="mb-8 text-sm text-slate-500">
        Help us improve OTRAS with your honest feedback.
      </p>

      {/* Feedback Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Question 1 - Rating */}
        <div className="p-6 bg-white border border-slate-200 rounded-xl">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            1. {questions[0].question}
          </h2>
          
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="p-1 transition-colors rounded-lg hover:bg-yellow-50"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= (hoverRating || rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Question 2 - Options */}
        <div className="p-6 bg-white border border-slate-200 rounded-xl">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            2. {questions[1].question}
          </h2>
          
          <div className="space-y-3">
            {questions[1].options.map((option, index) => (
              <label
                key={index}
                className="flex items-center p-3 transition-colors border rounded-lg cursor-pointer border-slate-200 hover:bg-blue-50 hover:border-blue-300"
              >
                <input
                  type="radio"
                  name="q1"
                  value={option}
                  checked={q1 === option}
                  onChange={(e) => setQ1(e.target.value)}
                  className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-slate-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Question 3 - Options */}
        <div className="p-6 bg-white border border-slate-200 rounded-xl">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            3. {questions[2].question}
          </h2>
          
          <div className="space-y-3">
            {questions[2].options.map((option, index) => (
              <label
                key={index}
                className="flex items-center p-3 transition-colors border rounded-lg cursor-pointer border-slate-200 hover:bg-blue-50 hover:border-blue-300"
              >
                <input
                  type="radio"
                  name="q2"
                  value={option}
                  checked={q2 === option}
                  onChange={(e) => setQ2(e.target.value)}
                  className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-slate-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Question 4 - Text Area */}
        <div className="p-6 bg-white border border-slate-200 rounded-xl">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            4. Any suggestions to improve OTRAS?
          </h2>
          
          <textarea
            value={suggestions}
            onChange={(e) => setSuggestions(e.target.value)}
            placeholder="Share your thoughts, feature requests, or issues..."
            rows="5"
            className="w-full px-4 py-3 border resize-none border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 text-sm font-semibold text-white transition-colors bg-blue-600 rounded-xl hover:bg-blue-700"
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default Feedback;