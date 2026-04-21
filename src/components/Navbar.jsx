import { useState, useEffect } from "react";
import { Menu, X, BookOpen } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import Otras_logo from "../assets/Otras_logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [open]);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Exams", path: "/exams" },
    { label: "Pricing", path: "/pricing" },
    { label: "About", path: "/about" },
  ];

  const go = (path) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-blue-100 shadow-sm">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <button
  onClick={() => go("/")}
  className="flex items-center h-16"
>
  <img
    src={Otras_logo}
    alt="OTRAS Logo"
    className="object-contain w-auto h-16"
  />
</button>

          {/* Desktop Links */}
          <div className="items-center hidden gap-1 md:flex">
            {navLinks.map((l) => (
              <button
                key={l.path}
                onClick={() => go(l.path)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === l.path
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:text-blue-700 hover:bg-blue-50"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="items-center hidden gap-2 md:flex">
            <button
              onClick={() => go("/signup")}
              className="px-4 py-2 text-sm font-medium text-blue-700 transition-colors border border-blue-600 rounded-lg hover:bg-blue-50"
            >
              Sign Up
            </button>
            <button
              onClick={() => go("/login")}
              className="px-4 py-2 text-sm font-medium text-white transition-colors bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700"
            >
              Login
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="p-2 rounded-md md:hidden text-slate-600 hover:text-blue-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {/* Overlay */}
{open && (
  <div
    className="fixed inset-0 z-40 bg-black/30 md:hidden"
    onClick={() => setOpen(false)}   // ✅ close on outside click
  />
)}

{/* Sidebar */}
<div
  className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 md:hidden ${
    open ? "translate-x-0" : "translate-x-full"
  }`}
>
  <div className="flex items-center justify-between p-5 border-b border-blue-100">
    <span className="text-lg font-bold text-blue-700">Menu</span>
    <button onClick={() => setOpen(false)}>✕</button>
  </div>

  <div className="p-4 space-y-2">
    {navLinks.map((l) => (
      <button
        key={l.path}
        onClick={() => {
          go(l.path);
          setOpen(false);   // ✅ close after click
        }}
        className={`block w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          location.pathname === l.path
            ? "bg-blue-50 text-blue-700"
            : "text-slate-600 hover:text-blue-700 hover:bg-blue-50"
        }`}
      >
        {l.label}
      </button>
    ))}

    <div className="pt-4 space-y-2">
      <button
        onClick={() => {
          go("/signup");
          setOpen(false);
        }}
        className="w-full py-2 text-sm font-medium text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-50"
      >
        Sign Up
      </button>

      <button
        onClick={() => {
          go("/login");
          setOpen(false);
        }}
        className="w-full py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
      >
        Login
      </button>
    </div>
  </div>
</div>
      </div>
    </nav>
  );
}