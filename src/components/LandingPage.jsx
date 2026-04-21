import { useState } from 'react';
import { useNavigate } from "react-router-dom";

import OtrasNew from "../assets/OtrasNew.gif";
import {
  ArrowRight, CheckCircle, AlertCircle, Lightbulb, Target, TrendingUp,
  ChevronDown, ChevronUp, Users, ShieldCheck, Zap, BookOpen, Star
} from 'lucide-react';

const MISSION_IMG = "https://images.pexels.com/photos/6289027/pexels-photo-6289027.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const VISION_IMG = "https://images.pexels.com/photos/7551469/pexels-photo-7551469.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

import { faqs } from '../data/mockData';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      {/* Hero with Responsive Layout */}
      <section className="relative overflow-hidden text-white bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 bg-blue-400 rounded-full w-96 h-96" />
          <div className="absolute bottom-0 right-0 bg-blue-300 rounded-full w-80 h-80 translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="relative px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            
            {/* Left Column - Text Content */}
            <div className="order-2 text-center lg:text-left lg:order-1">
              <div className="inline-flex items-center gap-2 bg-blue-600 bg-opacity-50 border border-blue-400 rounded-full px-4 py-1.5 text-sm mb-6">
                <Star className="w-4 h-4 text-yellow-300" />
                <span>India's #1 Exam Readiness Platform</span>
              </div>
              
              <h1 className="mb-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                India's Unified Exam &{' '}
                <span className="text-yellow-300">Readiness</span> Platform
              </h1>
              
              <p className="max-w-xl mx-auto mb-8 text-base text-blue-100 sm:text-lg lg:mx-0">
                One ID. All Exams. Smart Readiness. Structured Growth.
              </p>
              
              {/* CTA Buttons - Stack on mobile, row on desktop */}
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <button
                  onClick={() => navigate("/signup")}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-blue-900 transition-all bg-yellow-400 shadow-lg sm:px-6 sm:py-3 sm:text-base rounded-xl hover:bg-yellow-300 hover:scale-105"
                >
                  Create OTRAS ID <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={() => navigate("/signup")}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white transition-all bg-white border border-white sm:px-6 sm:py-3 sm:text-base bg-opacity-10 border-opacity-40 rounded-xl hover:bg-opacity-20 hover:scale-105"
                >
                  Check Eligibility Free
                </button>
              </div>
              
              {/* Feature List - Responsive grid */}
              <div className="grid grid-cols-1 gap-3 mt-8 sm:grid-cols-3 sm:gap-4">
                <span className="flex items-center justify-center gap-1 text-xs text-blue-200 sm:text-sm lg:justify-start">
                  <CheckCircle className="w-3 h-3 text-green-400 sm:w-4 sm:h-4" /> Free to start
                </span>
                <span className="flex items-center justify-center gap-1 text-xs text-blue-200 sm:text-sm lg:justify-start">
                  <CheckCircle className="w-3 h-3 text-green-400 sm:w-4 sm:h-4" /> 500+ Exams
                </span>
                <span className="flex items-center justify-center gap-1 text-xs text-blue-200 sm:text-sm lg:justify-start">
                  <CheckCircle className="w-3 h-3 text-green-400 sm:w-4 sm:h-4" /> AI Score
                </span>
              </div>
            </div>

            {/* Right Column - Video/Image */}
            <div className="order-1 lg:order-2">
  <div className="relative max-w-sm mx-auto lg:max-w-md">

    <div className="relative overflow-hidden shadow-2xl rounded-2xl aspect-[4/3]">
      <img
        src={OtrasNew}
        alt="OTRAS Platform Demo"
        className="object-cover w-full h-full transition-transform duration-700 hover:scale-105"
      />

    </div>
  </div>
</div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="#ffffff" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-12 bg-slate-50 sm:py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-8 text-center sm:mb-12">
            <h2 className="mb-3 text-2xl font-bold sm:text-3xl lg:text-4xl text-slate-800">The Problem We Solve</h2>
            <p className="max-w-2xl mx-auto text-sm text-slate-500 sm:text-base lg:text-lg">Every exam aspirant in India faces the same chaos.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {[
              { icon: AlertCircle, title: "Multiple Portals", desc: "Students juggle 10+ portals for different exams." },
              { icon: AlertCircle, title: "Confusing Eligibility", desc: "Unclear criteria lead to wasted applications." },
              { icon: AlertCircle, title: "No Unified Tracking", desc: "No single place to track deadlines." },
              { icon: AlertCircle, title: "Scattered Resources", desc: "Study material is fragmented." },
              { icon: AlertCircle, title: "Delayed Notifications", desc: "Late notifications cause missed deadlines." },
              { icon: AlertCircle, title: "No Readiness Measure", desc: "No tool to measure exam readiness." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-4 transition-shadow bg-white border border-red-100 shadow-sm sm:p-6 rounded-xl hover:shadow-md">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-red-50 shrink-0">
                    <Icon className="w-4 h-4 text-red-500 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-sm font-semibold sm:text-base text-slate-800">{title}</h3>
                    <p className="text-xs leading-relaxed text-slate-500 sm:text-sm">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Solution */}
      <section className="py-12 bg-white sm:py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-8 text-center sm:mb-12">
            <h2 className="mb-3 text-2xl font-bold sm:text-3xl lg:text-4xl text-slate-800">Our Solution</h2>
            <p className="max-w-2xl mx-auto text-sm text-slate-500 sm:text-base">OTRAS brings everything under one smart, unified platform.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {[
              { icon: ShieldCheck, title: "One OTRAS ID", desc: "Single identity for all exam registrations.", color: "blue" },
              { icon: Zap, title: "AI Readiness Score", desc: "Personalized score & roadmap.", color: "yellow" },
              { icon: BookOpen, title: "500+ Exams", desc: "All exams tracked in one place.", color: "green" },
              { icon: TrendingUp, title: "Smart Analytics", desc: "Progress tracking & insights.", color: "purple" },
            ].map(({ icon: Icon, title, desc, color }) => {
              const colorMap = {
                blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100" },
                yellow: { bg: "bg-yellow-50", text: "text-yellow-600", border: "border-yellow-100" },
                green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-100" },
                purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-100" },
              };
              const c = colorMap[color];
              return (
                <div key={title} className={`p-5 sm:p-6 rounded-xl border ${c.border} ${c.bg} hover:shadow-md transition-shadow`}>
                  <div className={`p-2 sm:p-3 ${c.bg} rounded-xl inline-flex mb-3 sm:mb-4`}>
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${c.text}`} />
                  </div>
                  <h3 className="mb-1 text-base font-bold sm:text-lg text-slate-800">{title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 sm:text-sm">{desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 bg-blue-50 sm:py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-8 text-center sm:mb-12">
            <h2 className="mb-3 text-2xl font-bold sm:text-3xl lg:text-4xl text-slate-800">How It Works</h2>
            <p className="text-sm text-slate-500 sm:text-base">Get started in 4 simple steps.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
            {[
              { step: "01", title: "Create OTRAS ID", desc: "Sign up to get your unique OTRAS ID." },
              { step: "02", title: "Check Eligibility", desc: "See which exams you qualify for." },
              { step: "03", title: "Get AI Roadmap", desc: "Receive personalized study plan." },
              { step: "04", title: "Track & Apply", desc: "Monitor deadlines & apply." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 mb-3 text-base font-extrabold text-white bg-blue-600 rounded-full shadow-md sm:w-14 sm:h-14 sm:text-lg">
                  {step}
                </div>
                <h3 className="mb-1 text-sm font-bold sm:text-base text-slate-800">{title}</h3>
                <p className="text-xs leading-relaxed text-slate-500 sm:text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision, Mission & Future Goals */}
      <section className="py-12 bg-white sm:py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <p className="mb-1 text-xs font-semibold tracking-widest text-blue-600 uppercase sm:text-sm">About Us</p>
          <h2 className="mb-8 text-2xl font-bold sm:text-3xl lg:text-4xl text-slate-800 sm:mb-12">Our Vision, Your Mission & Future Goals</h2>
          
          <div className="space-y-12 sm:space-y-16">
            {/* Vision */}
            <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
              <div className="order-2 lg:order-1">
                <div className="flex items-center gap-2 mb-3 sm:gap-3 sm:mb-4">
                  <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg">
                    <Target className="w-5 h-5 text-blue-600 sm:w-6 sm:h-6" />
                  </div>
                  <h3 className="text-xl font-bold sm:text-2xl text-slate-800">Our Vision</h3>
                </div>
                <p className="mb-3 text-sm leading-relaxed text-slate-600 sm:text-base sm:mb-4">
                  To become India's most trusted exam readiness ecosystem — empowering every aspirant with equal access to opportunity.
                </p>
                <ul className="space-y-1.5 sm:space-y-2">
                  {["Universal exam access for all", "AI-driven personalized learning", "Zero missed opportunities"].map(pt => (
                    <li key={pt} className="flex items-start gap-1.5 text-xs sm:text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-blue-500 shrink-0 sm:w-5 sm:h-5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="order-1 lg:order-2">
                <img src={MISSION_IMG} alt="Vision" className="object-cover w-full h-48 shadow-xl rounded-xl sm:h-64 lg:h-72" />
              </div>
            </div>

            {/* Mission */}
            <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
              <div className="order-2 lg:order-2">
                <div className="flex items-center gap-2 mb-3 sm:gap-3 sm:mb-4">
                  <div className="p-1.5 sm:p-2 bg-green-100 rounded-lg">
                    <Lightbulb className="w-5 h-5 text-green-600 sm:w-6 sm:h-6" />
                  </div>
                  <h3 className="text-xl font-bold sm:text-2xl text-slate-800">Your Mission</h3>
                </div>
                <p className="mb-3 text-sm leading-relaxed text-slate-600 sm:text-base sm:mb-4">
                  To simplify India's exam landscape with a single intelligent platform for eligibility, readiness, and growth.
                </p>
                <ul className="space-y-1.5 sm:space-y-2">
                  {["Simplify exam registration", "Real-time eligibility intelligence", "Measurable growth"].map(pt => (
                    <li key={pt} className="flex items-start gap-1.5 text-xs sm:text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-500 shrink-0 sm:w-5 sm:h-5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="order-1 lg:order-1">
                <img src={VISION_IMG} alt="Mission" className="object-cover w-full h-48 shadow-xl rounded-xl sm:h-64 lg:h-72" />
              </div>
            </div>

            {/* Future Goals */}
            <div>
              <div className="flex items-center gap-2 mb-4 sm:gap-3 sm:mb-6">
                <div className="p-1.5 sm:p-2 bg-yellow-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-yellow-600 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-xl font-bold sm:text-2xl text-slate-800">Future Goals</h3>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
                {[
                  { title: "10M Users by 2027", desc: "Reach every district with language support." },
                  { title: "AI Mentor", desc: "24/7 AI mentor for doubt solving." },
                  { title: "Govt Partnerships", desc: "Official tie-ups with exam boards." },
                ].map(({ title, desc }) => (
                  <div key={title} className="p-4 text-white bg-gradient-to-br from-blue-600 to-blue-800 sm:p-6 rounded-xl">
                    <h4 className="mb-1 text-sm font-bold sm:text-base lg:text-lg">{title}</h4>
                    <p className="text-xs leading-relaxed text-blue-100 sm:text-sm">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-slate-50 sm:py-16">
        <div className="max-w-3xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="mb-8 text-center sm:mb-12">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl lg:text-4xl text-slate-800">FAQs</h2>
            <p className="text-sm text-slate-500 sm:text-base">Everything you need to know about OTRAS.</p>
          </div>
          <div className="space-y-2 sm:space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="overflow-hidden bg-white border border-blue-100 shadow-sm rounded-xl">
                <button
                  className="flex items-center justify-between w-full px-4 py-3 text-xs font-semibold text-left transition-colors sm:px-6 sm:py-4 sm:text-sm text-slate-800 hover:text-blue-700"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{faq.q}</span>
                  {openFaq === i ? 
                    <ChevronUp className="w-4 h-4 text-blue-500 shrink-0 sm:w-5 sm:h-5" /> : 
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 sm:w-5 sm:h-5" />
                  }
                </button>
                {openFaq === i && (
                  <div className="px-4 pt-2 pb-3 text-xs leading-relaxed border-t sm:px-6 sm:pt-3 sm:pb-4 sm:text-sm text-slate-600 border-blue-50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 text-white bg-gradient-to-r from-blue-700 to-blue-900 sm:py-16">
        <div className="max-w-4xl px-4 mx-auto text-center sm:px-6 lg:px-8">
          <Users className="w-8 h-8 mx-auto mb-4 text-yellow-300 sm:w-12 sm:h-12 sm:mb-6" />
          <h2 className="mb-3 text-2xl font-bold sm:text-3xl lg:text-4xl">Start Your Readiness Today</h2>
          <p className="max-w-2xl mx-auto mb-6 text-sm text-blue-100 sm:text-base sm:mb-8">
            Join thousands of aspirants using OTRAS to achieve their goals.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <button
              onClick={() => navigate("/signup")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-blue-900 transition-colors bg-yellow-400 shadow-lg sm:px-8 sm:py-4 sm:text-base rounded-xl hover:bg-yellow-300"
            >
              Create Free OTRAS ID <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => navigate('/exams')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-colors border border-white border-opacity-50 sm:px-8 sm:py-4 sm:text-base rounded-xl hover:bg-white hover:bg-opacity-10"
            >
              Browse Exams
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}