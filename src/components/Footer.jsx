import { BookOpen, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="pt-12 pb-6 bg-slate-900 text-slate-300">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 mb-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3 text-lg font-bold text-white">
              <BookOpen className="w-5 h-5 text-blue-400" />
              <span>OTRAS</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              India's Unified Exam & Readiness Platform. One ID. All Exams. Smart Readiness.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-blue-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/exams"
                  className="transition-colors hover:text-blue-400"
                >
                  Exams
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="transition-colors hover:text-blue-400"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="transition-colors hover:text-blue-400"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-3 text-sm font-semibold tracking-wider text-white uppercase">
              Legal
            </h4>
            <ul className="space-y-2 text-sm">
              <li><span className="transition-colors cursor-pointer hover:text-blue-400">Privacy Policy</span></li>
              <li><span className="transition-colors cursor-pointer hover:text-blue-400">Terms of Service</span></li>
              <li><span className="transition-colors cursor-pointer hover:text-blue-400">Data Protection</span></li>
              <li><span className="transition-colors cursor-pointer hover:text-blue-400">Grievance Policy</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 text-sm font-semibold tracking-wider text-white uppercase">
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>support@otras.in</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 pt-6 text-xs border-t border-slate-700 sm:flex-row text-slate-500">
          <p>&copy; 2026 OTRAS Platform. All rights reserved.</p>
          <p>Built for India's exam aspirants.</p>
        </div>
      </div>
    </footer>
  );
}