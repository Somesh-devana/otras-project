import { useState, useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./components/LandingPage";
import AboutPage from "./components/AboutPage";
import ExamsPage from "./components/ExamsPage";
import PricingPage from "./components/PricingPage";
import SignInPage from "./components/SignInPage";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import TextAttempt from "./components/panels/test/TestAttempt";
import Result from "./components/panels/test/Result";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("otrasUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    const { password, ...safeUserData } = userData;
    setUser(safeUserData);
    localStorage.setItem("otrasUser", JSON.stringify(safeUserData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("otrasUser");
  };

  // Hide Navbar/Footer on specific pages
  const hideNavFooter =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/attempt") ||
    location.pathname.startsWith("/result");

  // Loader
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900">
      {!hideNavFooter && <Navbar />}

      <main className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/exams" element={<ExamsPage />} />
          <Route path="/pricing" element={<PricingPage />} />

          <Route
            path="/signup"
            element={<SignInPage onLogin={handleLogin} />}
          />

          <Route
            path="/login"
            element={<Login onLogin={handleLogin} />}
          />

          {/* Test Attempt */}
          <Route
            path="/attempt/:id"
            element={
              user ? <TextAttempt /> : <Navigate to="/login" replace />
            }
          />

          {/* Result Page */}
          <Route
            path="/result"
            element={
              user ? <Result /> : <Navigate to="/login" replace />
            }
          />

          {/* Dashboard */}
          <Route
            path="/dashboard/*"
            element={
              user ? (
                <Dashboard user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!hideNavFooter && <Footer />}
    </div>
  );
}