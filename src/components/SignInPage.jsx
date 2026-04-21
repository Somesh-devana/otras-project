import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { BookOpen, Eye, EyeOff, CheckCircle, User, Mail, Phone, Lock, MapPin, GraduationCap, Calendar } from 'lucide-react';

import { states, educationLevels } from '../data/mockData';

function generateOtrasId(name, dob) {
  const initials = name.replace(/\s+/g, '').substring(0, 3).toUpperCase();
  const year = dob ? dob.split('-')[0].slice(-2) : '00';
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `OTRAS-${initials}${year}-${rand}`;
}

export default function SignInPage({ onLogin, setPage }) {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [otrasId, setOtrasId] = useState('');
  const [form, setForm] = useState({
    name: '', email: '', mobile: '', password: '',
    state: '', education: '', dob: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!form.mobile.match(/^[6-9]\d{9}$/)) e.mobile = 'Valid 10-digit mobile required';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (!form.state) e.state = 'Please select a state';
    if (!form.education) e.education = 'Please select education level';
    if (!form.dob) e.dob = 'Date of birth is required';
    return e;
  };

  const handleChange = (field, val) => {
    setForm(prev => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    const id = generateOtrasId(form.name, form.dob);
    setOtrasId(id);
    setSubmitted(true);
  };

  const handleGoToDashboard = () => {
    onLogin({ ...form, otrasId });
    navigate("/dashboard");
  };

  const fields = [
    { key: 'name', label: 'Full Name', type: 'text', icon: User, placeholder: 'Your full name' },
    { key: 'email', label: 'Email Address', type: 'email', icon: Mail, placeholder: 'example@email.com' },
    { key: 'mobile', label: 'Mobile Number', type: 'tel', icon: Phone, placeholder: '10-digit mobile number' },
    { key: 'dob', label: 'Date of Birth', type: 'date', icon: Calendar, placeholder: '' },
  ];

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-br from-blue-50 to-white">
        <div className="w-full max-w-md p-10 text-center bg-white border border-blue-100 shadow-xl rounded-3xl">
          <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="mb-2 text-2xl font-extrabold text-slate-800">OTRAS ID Created!</h2>
          <p className="mb-6 text-slate-500">Welcome, <span className="font-semibold text-blue-700">{form.name}</span>. Your unique OTRAS ID is:</p>
          <div className="px-6 py-4 mb-8 font-mono text-xl font-bold tracking-widest text-blue-800 border border-blue-200 bg-blue-50 rounded-xl">
            {otrasId}
          </div>
          <p className="mb-6 text-xs text-slate-400">Save this ID — it is your lifelong identifier for all exams on the OTRAS platform.</p>
          <button
            onClick={handleGoToDashboard}
            className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-colors shadow-md"
          >
            Go to My Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-10 bg-gradient-to-br from-blue-50 to-white">
      <div className="w-full max-w-lg p-8 bg-white border border-blue-100 shadow-xl rounded-3xl">
        <button
          onClick={() => navigate("/")}
          className="mb-4 text-sm font-medium text-blue-600 hover:underline"
        >
          Back to Home
        </button>

        
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <BookOpen className="text-blue-600 w-7 h-7" />
          <span className="text-xl font-extrabold text-blue-700">OTRAS</span>
        </div>
        <h2 className="mb-1 text-2xl font-extrabold text-center text-slate-800">Create Your OTRAS ID</h2>
        <p className="mb-8 text-sm text-center text-slate-400">Sign up once. Access all exams forever.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Text fields */}
          {fields.map(({ key, label, type, icon: Icon, placeholder }) => (
            <div key={key}>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
              <div className="relative">
                <Icon className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-slate-400" />
                <input
                  type={type}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={e => handleChange(key, e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 ${errors[key] ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
                />
              </div>
              {errors[key] && <p className="mt-1 text-xs text-red-500">{errors[key]}</p>}
            </div>
          ))}

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-slate-400" />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={e => handleChange('password', e.target.value)}
                className={`w-full pl-10 pr-10 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 ${errors.password ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
              />
              <button type="button" className="absolute -translate-y-1/2 right-3 top-1/2 text-slate-400" onClick={() => setShowPass(!showPass)}>
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
          </div>

          {/* State */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">State / UT</label>
            <div className="relative">
              <MapPin className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-slate-400" />
              <select
                value={form.state}
                onChange={e => handleChange('state', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 appearance-none ${errors.state ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
              >
                <option value="">Select your state</option>
                {states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            {errors.state && <p className="mt-1 text-xs text-red-500">{errors.state}</p>}
          </div>

          {/* Education Level */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Education Level</label>
            <div className="relative">
              <GraduationCap className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-slate-400" />
              <select
                value={form.education}
                onChange={e => handleChange('education', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 appearance-none ${errors.education ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
              >
                <option value="">Select education level</option>
                {educationLevels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            {errors.education && <p className="mt-1 text-xs text-red-500">{errors.education}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-colors shadow-md text-base mt-2"
          >
            Create My OTRAS ID
          </button>
        </form>
        <p className="mt-4 text-xs text-center text-slate-400">
          By signing up, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
