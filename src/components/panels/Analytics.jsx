import React from 'react';

const Analytics = () => {
  return (
    <div className="max-w-6xl px-4 py-6 mx-auto">
      {/* Header */}
      <h1 className="mb-6 text-2xl font-bold text-slate-800">Analytics Dashboard</h1>

      {/* Top Stats Row */}
      <div className="grid grid-cols-2 gap-4 mb-8 lg:grid-cols-4">
        {/* Avg Score */}
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <div className="text-3xl font-bold text-slate-800">65.1</div>
          <div className="text-sm text-slate-500">Avg Score</div>
          <div className="flex items-center gap-1 mt-2 text-xs font-medium text-green-600">
            <span>↑</span> +8.3 last month
          </div>
        </div>

        {/* Accuracy */}
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <div className="text-3xl font-bold text-slate-800">68%</div>
          <div className="text-sm text-slate-500">Accuracy</div>
          <div className="flex items-center gap-1 mt-2 text-xs font-medium text-green-600">
            <span>↑</span> +4% improvement
          </div>
        </div>

        {/* Tests Taken */}
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <div className="text-3xl font-bold text-slate-800">9</div>
          <div className="text-sm text-slate-500">Tests Taken</div>
          <div className="mt-2 text-xs text-slate-400">This session</div>
        </div>

        {/* Readiness */}
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <div className="text-3xl font-bold text-slate-800">72</div>
          <div className="text-sm text-slate-500">Readiness</div>
          <div className="mt-2 text-xs text-slate-400">Out of 100</div>
        </div>
      </div>

      {/* First Row - Score Trend and Accuracy by Subject side by side */}
      <div className="grid gap-6 mb-8 lg:grid-cols-2">
        {/* Score Trend Graph */}
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">Score Trend</h2>
          
          {/* Graph */}
          <div className="relative h-48">
            {/* Y-axis labels */}
            <div className="absolute left-0 flex flex-col justify-between h-full text-xs text-slate-400">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>
            
            {/* Graph area */}
            <div className="h-full ml-8">
              {/* Line graph */}
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                {/* Grid lines */}
                <line x1="0" y1="25" x2="100" y2="25" stroke="#e2e8f0" strokeWidth="0.5" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="#e2e8f0" strokeWidth="0.5" />
                <line x1="0" y1="75" x2="100" y2="75" stroke="#e2e8f0" strokeWidth="0.5" />
                
                {/* Data points and line - Updated to match SCORE_DATA [65,66,67,68,69,70,71,72,73] */}
                <polyline
                  points="0,35 12.5,34 25,33 37.5,32 50,31 62.5,30 75,29 87.5,28 100,27"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
                
                {/* Data points circles */}
                <circle cx="0" cy="35" r="2" fill="#3b82f6" />
                <circle cx="12.5" cy="34" r="2" fill="#3b82f6" />
                <circle cx="25" cy="33" r="2" fill="#3b82f6" />
                <circle cx="37.5" cy="32" r="2" fill="#3b82f6" />
                <circle cx="50" cy="31" r="2" fill="#3b82f6" />
                <circle cx="62.5" cy="30" r="2" fill="#3b82f6" />
                <circle cx="75" cy="29" r="2" fill="#3b82f6" />
                <circle cx="87.5" cy="28" r="2" fill="#3b82f6" />
                <circle cx="100" cy="27" r="2" fill="#3b82f6" />
              </svg>
            </div>
          </div>

          {/* X-axis labels */}
          <div className="flex justify-between mt-2 ml-8 text-xs text-slate-500">
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
          </div>
        </div>

        {/* Accuracy by Subject */}
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">Accuracy by Subject</h2>
          
          <div className="space-y-3">
            {/* GK */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-slate-600">GK</span>
                <span className="text-sm font-medium text-slate-700">72%</span>
              </div>
              <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '72%' }} />
              </div>
            </div>

            {/* Quant */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-slate-600">Quant</span>
                <span className="text-sm font-medium text-slate-700">56%</span>
              </div>
              <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '56%' }} />
              </div>
            </div>

            {/* English */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-slate-600">English</span>
                <span className="text-sm font-medium text-slate-700">80%</span>
              </div>
              <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '80%' }} />
              </div>
            </div>

            {/* Reasoning */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-slate-600">Reasoning</span>
                <span className="text-sm font-medium text-slate-700">64%</span>
              </div>
              <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '64%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Row - Weakness Heatmap */}
      <div className="mb-8">
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">Weakness Heatmap</h2>
          
          {/* Legend */}
          <div className="flex gap-4 mb-4">
            <span className="flex items-center gap-1 text-xs">
              <span className="w-3 h-3 bg-red-100 border border-red-200 rounded"></span> Weak
            </span>
            <span className="flex items-center gap-1 text-xs">
              <span className="w-3 h-3 bg-yellow-100 border border-yellow-200 rounded"></span> Below Avg
            </span>
            <span className="flex items-center gap-1 text-xs">
              <span className="w-3 h-3 bg-green-100 border border-green-200 rounded"></span> Good
            </span>
            <span className="flex items-center gap-1 text-xs">
              <span className="w-3 h-3 bg-green-200 border border-green-300 rounded"></span> Strong
            </span>
          </div>

          {/* Heatmap Grid */}
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
            <div className="p-3 bg-green-100 border border-green-200 rounded-lg">
              <p className="text-sm font-medium">Modern History</p>
              <p className="text-xs text-green-700">Good</p>
            </div>
            <div className="p-3 bg-green-200 border border-green-300 rounded-lg">
              <p className="text-sm font-medium">Polity</p>
              <p className="text-xs text-green-800">Strong</p>
            </div>
            <div className="p-3 bg-yellow-100 border border-yellow-200 rounded-lg">
              <p className="text-sm font-medium">Geography</p>
              <p className="text-xs text-yellow-700">Below Avg</p>
            </div>
            <div className="p-3 bg-yellow-100 border border-yellow-200 rounded-lg">
              <p className="text-sm font-medium">Economy</p>
              <p className="text-xs text-yellow-700">Below Avg</p>
            </div>
            <div className="p-3 bg-green-100 border border-green-200 rounded-lg">
              <p className="text-sm font-medium">Science & Tech</p>
              <p className="text-xs text-green-700">Good</p>
            </div>
            <div className="p-3 bg-yellow-100 border border-yellow-200 rounded-lg">
              <p className="text-sm font-medium">Arithmetic</p>
              <p className="text-xs text-yellow-700">Below Avg</p>
            </div>
            <div className="p-3 bg-green-100 border border-green-200 rounded-lg">
              <p className="text-sm font-medium">Algebra</p>
              <p className="text-xs text-green-700">Good</p>
            </div>
            <div className="p-3 bg-red-100 border border-red-200 rounded-lg">
              <p className="text-sm font-medium">Data Interpretation</p>
              <p className="text-xs text-red-700">Weak</p>
            </div>
            <div className="p-3 bg-green-200 border border-green-300 rounded-lg">
              <p className="text-sm font-medium">Reading Comprehension</p>
              <p className="text-xs text-green-800">Strong</p>
            </div>
            <div className="p-3 bg-green-200 border border-green-300 rounded-lg">
              <p className="text-sm font-medium">Grammar</p>
              <p className="text-xs text-green-800">Strong</p>
            </div>
            <div className="p-3 bg-yellow-100 border border-yellow-200 rounded-lg">
              <p className="text-sm font-medium">Seating Arrangement</p>
              <p className="text-xs text-yellow-700">Below Avg</p>
            </div>
            <div className="p-3 bg-green-100 border border-green-200 rounded-lg">
              <p className="text-sm font-medium">Blood Relations</p>
              <p className="text-xs text-green-700">Good</p>
            </div>
          </div>
        </div>
      </div>

      {/* Third Row - Readiness Progression Timeline */}
      <div className="mb-8">
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">Readiness Progression Timeline</h2>
          
          <div className="space-y-2">
            {/* Sep 2025 */}
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <div className="flex items-center justify-between flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-800">45</span>
                  <span className="text-sm text-slate-500">Beginner</span>
                </div>
                <span className="text-sm text-slate-400">Sep 2025</span>
              </div>
            </div>
            
            {/* Nov 2025 */}
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <div className="flex items-center justify-between flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-800">55</span>
                  <span className="text-sm text-slate-500">Beginner+</span>
                </div>
                <span className="text-sm text-slate-400">Nov 2025</span>
              </div>
            </div>
            
            {/* Jan 2026 */}
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <div className="flex items-center justify-between flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-800">61</span>
                  <span className="text-sm text-slate-500">Intermediate</span>
                </div>
                <span className="text-sm text-slate-400">Jan 2026</span>
              </div>
            </div>
            
            {/* Mar 2026 */}
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <div className="flex items-center justify-between flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-800">68</span>
                  <span className="text-sm text-slate-500">Intermediate+</span>
                </div>
                <span className="text-sm text-slate-400">Mar 2026</span>
              </div>
            </div>
            
            {/* May 2026 */}
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <div className="flex items-center justify-between flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-800">72</span>
                  <span className="text-sm text-slate-500">Intermediate+</span>
                </div>
                <span className="text-sm text-slate-400">May 2026</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="pt-4 mt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Started at</span>
              <span className="font-medium text-slate-800">45 (Beginner)</span>
            </div>
            <div className="flex items-center justify-between mt-1 text-sm">
              <span className="text-slate-500">Current</span>
              <span className="font-medium text-green-600">72 (Intermediate+)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;