import { Target, Lightbulb, Server, ShieldCheck, FlaskConical, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AboutPage() {
  const navigate = useNavigate();
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">About OTRAS</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            One Total Readiness &amp; Access System — redefining how India prepares for competitive exams.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Vision */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Target className="w-7 h-7 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Vision</h2>
          </div>
          <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
            <p className="text-slate-700 text-lg leading-relaxed mb-6">
              To become India&apos;s most trusted and inclusive exam readiness ecosystem — empowering every aspirant regardless of geography, language, or economic background.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                "Universal access to all exam opportunities",
                "Equal opportunity for rural and urban aspirants",
                "AI-powered personalized preparation for everyone",
              ].map(v => (
                <div key={v} className="bg-white rounded-xl p-4 border border-blue-200 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-green-100 rounded-xl">
              <Lightbulb className="w-7 h-7 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Mission</h2>
          </div>
          <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
            <p className="text-slate-700 text-lg leading-relaxed mb-6">
              To simplify India&apos;s fragmented exam ecosystem by delivering a unified, intelligent platform that manages eligibility, preparation, deadlines, mock tests, and growth analytics — all in one place under one identity.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Eliminate multiple portal chaos with one OTRAS ID",
                "Provide real-time, AI-driven eligibility intelligence",
                "Connect aspirants with structured learning pathways",
                "Deliver objective readiness measurement and feedback",
              ].map(m => (
                <div key={m} className="bg-white rounded-xl p-4 border border-green-200 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600">{m}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Infrastructure Model */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-purple-100 rounded-xl">
              <Server className="w-7 h-7 text-purple-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Infrastructure Model</h2>
          </div>
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              OTRAS is built on a cloud-native, scalable infrastructure designed to handle millions of concurrent users during peak exam season with high availability and low latency.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Cloud-Native", desc: "Hosted on enterprise-grade cloud with 99.9% uptime SLA." },
                { title: "Data Encryption", desc: "End-to-end encryption for all user data and transactions." },
                { title: "Scalable APIs", desc: "Microservices architecture supporting millions of users." },
                { title: "Offline Mode", desc: "Key features available offline for low-connectivity regions." },
              ].map(({ title, desc }) => (
                <div key={title} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                  <h4 className="font-bold text-slate-800 mb-2">{title}</h4>
                  <p className="text-sm text-slate-500">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Data Privacy */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-yellow-100 rounded-xl">
              <ShieldCheck className="w-7 h-7 text-yellow-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Data Privacy Commitment</h2>
          </div>
          <div className="bg-yellow-50 rounded-2xl p-8 border border-yellow-100">
            <p className="text-slate-700 text-lg leading-relaxed mb-6">
              Your data belongs to you. We are committed to full transparency and compliance with India&apos;s Digital Personal Data Protection Act (DPDP Act, 2023).
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { title: "No Data Selling", desc: "We never sell or share your personal data with advertisers or third parties." },
                { title: "User Control", desc: "You can download, edit, or delete your data at any time from your profile." },
                { title: "Transparent Usage", desc: "Clear disclosure of how each piece of data is used within the platform." },
              ].map(({ title, desc }) => (
                <div key={title} className="bg-white rounded-xl p-5 border border-yellow-200">
                  <ShieldCheck className="w-5 h-5 text-yellow-500 mb-3" />
                  <h4 className="font-bold text-slate-800 mb-1">{title}</h4>
                  <p className="text-sm text-slate-500">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pilot Status */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-orange-100 rounded-xl">
              <FlaskConical className="w-7 h-7 text-orange-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Pilot Status Disclosure</h2>
          </div>
          <div className="bg-orange-50 rounded-2xl p-8 border border-orange-100">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-orange-100 rounded-xl shrink-0">
                <FlaskConical className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">Currently in Pilot Phase</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  OTRAS is currently operating in a controlled pilot phase across select states. Features, data, and exam coverage may be limited during this period. We are actively onboarding institutions and expanding our exam database.
                </p>
                <ul className="space-y-2">
                  {[
                    "Pilot covers Delhi, Maharashtra, and Tamil Nadu initially",
                    "Full national rollout planned for Q3 2026",
                    "Feedback from pilot users directly shapes the product",
                    "All pilot data is fully protected and compliant",
                  ].map(d => (
                    <li key={d} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-orange-500 shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center py-8">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">Ready to join the movement?</h3>
          <button
            onClick={() => navigate('/signup')}
            className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-md"
          >
            Create Your OTRAS ID Free
          </button>
        </div>
      </div>
    </div>
  );
}
