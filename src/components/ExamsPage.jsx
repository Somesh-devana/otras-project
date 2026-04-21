import { useState } from 'react';
import { Search, Calendar, ChevronRight, Filter } from 'lucide-react';
import { exams, categoryLabels, stateLabels, qualLabels, typeColors } from '../data/mockData';

import { useNavigate } from 'react-router-dom';

export default function ExamsPage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState('all');
  const [state, setState] = useState('all');
  const [qual, setQual] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = exams.filter(e => {
    if (category !== 'all' && e.category !== category) return false;
    if (state !== 'all' && e.state !== state) return false;
    if (qual !== 'all' && e.qualification !== qual) return false;
    if (search && !e.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="px-4 text-white bg-gradient-to-r from-blue-700 to-blue-900 py-14">
        <div className="mx-auto text-center max-w-7xl">
          <h1 className="mb-4 text-4xl font-extrabold sm:text-5xl">Browse Exams</h1>
          <p className="max-w-2xl mx-auto mb-8 text-lg text-blue-100">
            Explore 500+ Central, State, and entrance exams. Filter by eligibility and apply with one click.
          </p>
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute w-5 h-5 -translate-y-1/2 left-4 top-1/2 text-slate-400" />
            <input
              type="text"
              aria-label="Search exams"
              placeholder="Search exams..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl text-slate-800 text-base focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
            />
          </div>
        </div>
      </div>

      <div className="px-4 py-10 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="p-5 mb-8 border bg-slate-50 rounded-2xl border-slate-200">
          <div className="flex items-center gap-2 mb-4 font-semibold text-slate-700">
            <Filter className="w-4 h-4" />
            Filters
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {/* Category */}
            <div>
              <label className="block mb-2 text-xs font-semibold tracking-wider uppercase text-slate-500">Category</label>
              <div className="flex flex-wrap gap-2">
                {Object.entries(categoryLabels).map(([k, v]) => (
                  <button
                    key={k}
                    onClick={() => setCategory(k)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      category === k ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            {/* State */}
            <div>
              <label className="block mb-2 text-xs font-semibold tracking-wider uppercase text-slate-500">State</label>
              <select
                value={state}
                onChange={e => setState(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border rounded-lg border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                {Object.entries(stateLabels).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            {/* Qualification */}
            <div>
              <label className="block mb-2 text-xs font-semibold tracking-wider uppercase text-slate-500">Qualification</label>
              <select
                value={qual}
                onChange={e => setQual(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border rounded-lg border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                {Object.entries(qualLabels).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="mb-6 text-sm text-slate-500">Showing <span className="font-semibold text-slate-700">{filtered.length}</span> exams</p>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(exam => (
            <div key={exam.id} className="p-6 transition-all bg-white border border-slate-200 rounded-2xl hover:shadow-lg hover:border-blue-200 group">
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[exam.type]}`}>
                  {exam.type}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-bold transition-colors text-slate-800 group-hover:text-blue-700">{exam.name}</h3>
              <div className="mb-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span className="w-2 h-2 bg-blue-400 rounded-full shrink-0" />
                  <span><span className="font-medium text-slate-700">Eligibility:</span> {exam.eligibility}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Calendar className="w-4 h-4 text-orange-500 shrink-0" />
                  <span><span className="font-medium text-slate-700">Deadline:</span> {exam.deadline}</span>
                </div>
              </div>
              <button
                onClick={() => navigate('/signup')}
                className="w-full flex items-center justify-center gap-1 bg-blue-50 text-blue-700 font-semibold py-2.5 rounded-lg hover:bg-blue-600 hover:text-white transition-colors text-sm"
              >
                View Details <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-slate-400">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">No exams found matching your filters.</p>
            <p className="mt-1 text-sm">Try changing the filter or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}
