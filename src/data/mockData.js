import { Star, Zap, Crown } from 'lucide-react';

export const exams = [
  { id: 1, name: "UPSC Civil Services", category: "central", qualification: "graduate", state: null, eligibility: "Graduate, Age 21-32", deadline: "Feb 14, 2026", type: "Central" },
  { id: 2, name: "SSC CGL 2026", category: "central", qualification: "graduate", state: null, eligibility: "Graduate, Age 18-27", deadline: "Mar 10, 2026", type: "Central" },
  { id: 3, name: "RRB NTPC", category: "central", qualification: "12th", state: null, eligibility: "12th Pass, Age 18-30", deadline: "Apr 5, 2026", type: "Central" },
  { id: 4, name: "IBPS PO", category: "central", qualification: "graduate", state: null, eligibility: "Graduate, Age 20-30", deadline: "May 20, 2026", type: "Central" },
  { id: 5, name: "Maharashtra PSC (MPSC)", category: "state", qualification: "graduate", state: "maharashtra", eligibility: "Graduate, Age 19-38", deadline: "Mar 28, 2026", type: "State" },
  { id: 6, name: "TNPSC Group 2", category: "state", qualification: "graduate", state: "tamilnadu", eligibility: "Graduate, Age 18-32", deadline: "Feb 28, 2026", type: "State" },
  { id: 7, name: "UPPSC PCS", category: "state", qualification: "graduate", state: "uttarpradesh", eligibility: "Graduate, Age 21-40", deadline: "Jun 15, 2026", type: "State" },
  { id: 10, name: "Delhi PSC (DPSC)", category: "state", qualification: "graduate", state: "delhi", eligibility: "Graduate, Age 21-32", deadline: "Apr 20, 2026", type: "State" },
  { id: 11, name: "SBI PO 2026", category: "central", qualification: "graduate", state: null, eligibility: "Graduate, Age 21-30", deadline: "May 5, 2026", type: "Central" },
];

export const categoryLabels = { all: "All", central: "Central", state: "State", };
export const stateLabels = { all: "All States", delhi: "Delhi", maharashtra: "Maharashtra", tamilnadu: "Tamil Nadu", uttarpradesh: "Uttar Pradesh" };
export const qualLabels = { all: "All Qualifications", "10th": "10th Pass", "12th": "12th Pass", graduate: "Graduate" };

export const typeColors = {
  Central: "bg-blue-100 text-blue-700",
  State: "bg-green-100 text-green-700",
  Entrance: "bg-purple-100 text-purple-700",
};

export const eligibleExams = [
  { name: "SSC CGL 2026", deadline: "Mar 10, 2026", match: 98 },
  { name: "IBPS PO 2026", deadline: "May 20, 2026", match: 92 },
  { name: "SBI PO 2026", deadline: "May 5, 2026", match: 88 },
  { name: "UPSC Civil Services", deadline: "Feb 14, 2026", match: 75 },
];

export const upcomingDeadlines = [
  { name: "UPSC CSE Prelims", date: "Feb 14, 2026", daysLeft: 18, urgent: true },
  { name: "SSC CGL Tier 1", date: "Mar 10, 2026", daysLeft: 42, urgent: false },
  { name: "NEET UG 2026", date: "Mar 7, 2026", daysLeft: 39, urgent: false },
  { name: "JEE Main Session 2", date: "Jan 30, 2026", daysLeft: 5, urgent: true },
];

export const savedExams = [
  { name: "TNPSC Group 2", type: "State" },
  { name: "CLAT 2026", type: "Entrance" },
  { name: "RRB NTPC", type: "Central" },
];

export const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "",
    tagline: "Get started at no cost",
    icon: Star,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-600",
    borderColor: "border-slate-200",
    headerBg: "bg-slate-50",
    btnClass: "bg-slate-800 hover:bg-slate-700 text-white",
    features: [
      "Eligibility check for all exams",
      "Limited dashboard access",
      "Basic exam notifications",
      "OTRAS ID creation",
      "Browse 500+ exam listings",
    ],
    disabled: ["AI Readiness Roadmap", "Mock Tests", "Downloadable Reports", "Progress Analytics", "Priority Updates"],
  },
  {
    name: "Pro",
    price: "₹299",
    period: "/month",
    tagline: "For serious aspirants",
    icon: Zap,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    borderColor: "border-blue-300",
    headerBg: "bg-blue-600",
    textColor: "text-white",
    btnClass: "bg-white text-blue-700 hover:bg-blue-50 font-bold",
    badge: "Most Popular",
    features: [
      "Everything in Free",
      "Full Readiness Score",
      "AI Roadmap & Strategy",
      "Downloadable PDF report",
      "Advanced exam notifications",
      "Deadline tracker",
    ],
    disabled: ["Mock Tests", "Progress Analytics", "Priority Updates"],
  },
  {
    name: "Premium",
    price: "₹499",
    period: "/month",
    tagline: "Complete exam mastery",
    icon: Crown,
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
    borderColor: "border-yellow-300",
    headerBg: "bg-gradient-to-br from-yellow-500 to-orange-500",
    textColor: "text-white",
    btnClass: "bg-white text-yellow-700 hover:bg-yellow-50 font-bold",
    features: [
      "Everything in Pro",
      "Unlimited Mock Tests",
      "Detailed Progress Analytics",
      "Priority exam updates",
      "AI mentor suggestions",
      "Performance benchmarking",
      "Dedicated support",
    ],
    disabled: [],
  },
];

export const faqs = [
  { q: "What is an OTRAS ID?", a: "OTRAS ID is your single unified identity for all government and competitive exams in India. It stores your eligibility data, tracks your readiness, and connects you to all relevant exams in one place." },
  { q: "Is the eligibility check really free?", a: "Yes. The basic eligibility check is completely free for all users. No credit card required." },
  { q: "Which exams are covered?", a: "OTRAS covers Central exams (UPSC, SSC, Railways, Banking), State-level PSC exams, and qualification-based entrance tests across India." },
  { q: "How is my data protected?", a: "We follow strict data privacy standards. Your personal data is encrypted, never sold to third parties, and you retain full control over your profile at all times." },
  { q: "What is the AI Readiness Score?", a: "The AI Readiness Score analyzes your education background, preparation level, and exam eligibility to generate a personalized roadmap and score for each exam." },
];

export const states = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana",
  "Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh",
];

export const educationLevels = [
  "10th Pass","12th Pass","Diploma","Graduate (BA/BSc/BCom/BE)",
  "Post Graduate","PhD","Other",
];
