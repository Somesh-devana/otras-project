import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import Eligibility from './panels/Eligibility';
import Tests from './panels/Tests';
import MockTests from './panels/MockTests';
import Applications from './panels/Applications';
import Analytics from './panels/Analytics';
import Feedback from './panels/Feedback';
import Profile from './panels/Profile';
import ExamAttempt from "./panels/test/TestAttempt";
import Result from "./panels/test/Result";

import {
  LayoutDashboard, CheckSquare, FileText, PenTool, BarChart2,
  MessageSquare, User, Menu, X, BookOpen, Bell, ChevronRight,
  Calendar, Star, Target, ArrowRight, Award, TrendingUp, LogOut,
  Clock, Bookmark
} from 'lucide-react';

const sidebarItems = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'eligibility', label: 'Eligibility', icon: CheckSquare },
  { key: 'tests', label: 'Tests', icon: FileText },
  { key: 'mocks', label: 'Mock Tests', icon: PenTool },
  { key: 'applications', label: 'Applications', icon: BookOpen },
  { key: 'analytics', label: 'Analytics', icon: BarChart2 },
  { key: 'feedback', label: 'Feedback', icon: MessageSquare },
  { key: 'profile', label: 'Profile', icon: User },
];

import { eligibleExams, upcomingDeadlines, savedExams } from '../data/mockData';

function DashboardHome({ user, handleNavigation }) {
  return (
    <div className="space-y-6">
      {/* Readiness Banner */}
      <div className="p-6 text-white bg-gradient-to-r rounded-2xl">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="mb-1 text-xl font-bold text-blue-700">Take Your Readiness Test</h2>
            <p className="max-w-md text-sm text-gray-900">
              Discover your readiness score and get a personalized AI roadmap for your target exams.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button
              onClick={() => handleNavigation('tests')}
              className="flex items-center gap-2 bg-blue-600 text-white-900 font-bold px-4 py-2.5 rounded-xl hover:bg-blue-600 transition-colors text-sm"
            >
              Go to Test <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNavigation('eligibility')}
              className="flex items-center gap-2 bg-white bg-opacity-20 border border-blue-500 border-opacity-30 text-blue-600 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-600 hover:bg-opacity-100 hover:text-white hover:border-blue-600 transition-all duration-200 text-sm"
            >
              All Exams
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Eligible Exams", value: "12", icon: CheckSquare, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Last Test Score", value: "76%", icon: Award, color: "text-green-600", bg: "bg-green-50" },
          { label: "Upcoming Deadlines", value: "4", icon: Calendar, color: "text-orange-600", bg: "bg-orange-50" },
          { label: "Saved Exams", value: "3", icon: Bookmark, color: "text-purple-600", bg: "bg-purple-50" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="p-4 bg-white border shadow-sm border-slate-200 rounded-xl">
            <div className={`inline-flex p-2 ${bg} rounded-lg mb-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="text-2xl font-extrabold text-slate-800">{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Eligible Exams */}
      <div className="p-6 bg-white border shadow-sm border-slate-200 rounded-2xl">
        <h3 className="flex items-center gap-2 mb-4 font-bold text-slate-800">
          <Target className="w-5 h-5 text-blue-600" /> Eligible Exams
        </h3>
        <div className="space-y-3">
          {eligibleExams.map(e => (
            <div key={e.name} className="flex items-center justify-between p-3 transition-colors bg-slate-50 rounded-xl hover:bg-blue-50">
              <div>
                <p className="text-sm font-semibold text-slate-800">{e.name}</p>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Deadline: {e.deadline}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2 py-1 text-xs font-bold text-green-700 bg-green-100 rounded-full">{e.match}% match</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming Deadlines */}
        <div className="p-6 bg-white border shadow-sm border-slate-200 rounded-2xl">
          <h3 className="flex items-center gap-2 mb-4 font-bold text-slate-800">
            <Clock className="w-5 h-5 text-orange-500" /> Upcoming Deadlines
          </h3>
          <div className="space-y-3">
            {upcomingDeadlines.map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-800">{d.name}</p>
                  <p className="text-xs text-slate-500">{d.date}</p>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${d.urgent ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                  {d.daysLeft}d left
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Saved Exams */}
        <div className="p-6 bg-white border shadow-sm border-slate-200 rounded-2xl">
          <h3 className="flex items-center gap-2 mb-4 font-bold text-slate-800">
            <Bookmark className="w-5 h-5 text-purple-500" /> Saved Exams
          </h3>
          <div className="space-y-3">
            {savedExams.map(e => (
              <div key={e.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <p className="text-sm font-medium text-slate-800">{e.name}</p>
                <span className="px-2 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded-full">{e.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PlaceholderTab({ label, icon: Icon }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-64 text-slate-400">
      <Icon className="w-12 h-12 mb-4 opacity-30" />
      <p className="text-lg font-medium text-slate-600">{label}</p>
      <p className="mt-1 text-sm">This section is coming soon.</p>
    </div>
  );
}

export default function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [score, setScore] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Get current tab from URL path
  const currentPath =
  location.pathname === "/dashboard"
    ? "dashboard"
    : location.pathname.replace("/dashboard/", "");
  
  // Handle navigation
  const handleNavigation = (key) => {
    if (key === 'dashboard') {
      navigate('/dashboard');
    } else {
      navigate(`/dashboard/${key}`);
    }
    setSidebarOpen(false);
  };

  // Handle test navigation (for examAttempt and result)
  const handleTestNavigation = (tab, testScore = null) => {
    if (testScore) {
      setScore(testScore);
    }
    handleNavigation(tab);
  };

  const currentItem = sidebarItems.find(i => i.key === currentPath) || sidebarItems[0];

  const renderContent = () => {
    switch (currentPath) {
      case "eligibility":
        return <Eligibility />;

      case "tests":
        return <Tests handleNavigation={handleTestNavigation} />;

      case "mocks":
        return <MockTests />;

      case "applications":
        return <Applications />;

      case "analytics":
        return <Analytics />;

      case "feedback":
        return <Feedback />;

      case "profile":
        return <Profile user={user} />;
      
      case "examAttempt":
        return <ExamAttempt handleNavigation={handleTestNavigation} />;

      case "result":
        return <Result handleNavigation={handleTestNavigation} score={score} />;

      default:
        return <DashboardHome user={user} handleNavigation={handleNavigation} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar overlay on mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black bg-opacity-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-blue-800 text-white border-r border-blue-600 flex flex-col transform transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-blue-700">
    <div className="flex items-center gap-2">
      <BookOpen className="w-6 h-6 text-white" />
      <span className="text-lg font-extrabold text-white">OTRAS</span>
    </div>
    <button className="p-1 text-white rounded-lg lg:hidden hover:bg-blue-700" onClick={() => setSidebarOpen(false)}>
      <X className="w-5 h-5" />
    </button>
  </div>

        {/* User info */}
        <div className="px-5 py-4 border-b border-blue-700">
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center w-10 h-10 bg-blue-500 rounded-full">
        <User className="w-5 h-5 text-white" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-white truncate">{user?.name || 'Aspirant'}</p>
        <p className="font-mono text-xs text-blue-200 truncate">{user?.otrasId || 'OTRAS-ID'}</p>
      </div>
    </div>
  </div>

        {/* Nav - UPDATED: Now uses URL for active state */}
<nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
    {sidebarItems.map(({ key, label, icon: Icon }) => {
      const isActive = currentPath === key;
      
      return (
        <button
          key={key}
          onClick={() => handleNavigation(key)}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
            transition-all duration-200
            ${isActive 
              ? 'bg-blue-700 text-white shadow-sm'  // Selected state - darker blue
              : 'text-blue-100 hover:bg-blue-700 hover:text-white'  // Hover state
            }
          `}
        >
          <Icon className="w-4 h-4 shrink-0" />
          {label}
        </button>
      );
    })}
  </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-blue-700">
    <button
      onClick={onLogout}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-blue-100 hover:bg-red-600 hover:text-white transition-colors"
    >
      <LogOut className="w-4 h-4 shrink-0" />
      Logout
    </button>
  </div>
</aside>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
            <div>
              <h1 className="font-bold text-slate-800">{currentItem?.label || 'Dashboard'}</h1>
              <p className="hidden text-xs text-slate-400 sm:block">Welcome back, {user?.name?.split(' ')[0] || 'Aspirant'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 transition-colors rounded-lg hover:bg-slate-100">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            
            {/* FIXED: Made the profile icon clickable */}
            <button 
              onClick={() => handleNavigation('profile')}
              className="flex items-center justify-center w-8 h-8 transition-colors bg-blue-100 rounded-full hover:bg-blue-200"
            >
              <User className="w-4 h-4 text-blue-600" />
            </button>
          </div>
        </header>

        {/* Content area */}
        <main className="flex-1 p-4 overflow-y-auto sm:p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}