import { CheckCircle, ArrowRight, Star, Zap, Crown } from 'lucide-react';

import { plans } from '../data/mockData';

import { useNavigate } from 'react-router-dom';

export default function PricingPage() {
  const navigate = useNavigate();
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Start free. Upgrade when you are ready. No hidden fees, no long-term commitment required.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isMid = plan.badge;
            return (
              <div
                key={plan.name}
                className={`relative rounded-2xl border-2 ${plan.borderColor} overflow-hidden shadow-md hover:shadow-xl transition-shadow ${isMid ? 'lg:-mt-4 lg:mb-4' : ''}`}
              >
                {plan.badge && (
                  <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-bl-xl">
                    {plan.badge}
                  </div>
                )}
                {/* Header */}
                <div className={`${plan.headerBg} p-6 ${plan.textColor || 'text-slate-800'}`}>
                  <div className={`inline-flex p-2 ${plan.iconBg} rounded-lg mb-3`}>
                    <Icon className={`w-5 h-5 ${plan.iconColor}`} />
                  </div>
                  <h3 className="text-2xl font-extrabold">{plan.name}</h3>
                  <p className={`text-sm mt-1 ${plan.textColor ? 'text-white text-opacity-80' : 'text-slate-500'}`}>{plan.tagline}</p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-black">{plan.price}</span>
                    <span className={`text-sm ${plan.textColor ? 'text-white text-opacity-70' : 'text-slate-400'}`}>{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="bg-white p-6">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-3 text-sm text-slate-700">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                    {plan.disabled.map(f => (
                      <li key={f} className="flex items-start gap-3 text-sm text-slate-400 line-through">
                        <CheckCircle className="w-4 h-4 text-slate-200 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => navigate('/signup')}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-colors ${plan.btnClass} shadow-sm`}
                  >
                    Get Started <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ-lite */}
        <div className="mt-16 bg-blue-50 rounded-2xl p-8 border border-blue-100 text-center">
          <h3 className="text-xl font-bold text-slate-800 mb-3">Have questions about pricing?</h3>
          <p className="text-slate-500 mb-6 max-w-xl mx-auto">
            All plans come with a 7-day free trial. You can cancel anytime. No contracts, no surprises.
          </p>
          <button
            onClick={() => navigate('/about')}
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
          >
            Learn More About OTRAS <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
