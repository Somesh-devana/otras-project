import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Eye, EyeOff, Mail, Lock } from "lucide-react";

export default function LoginPage({ onLogin }) {

  const navigate = useNavigate(); 

  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      e.email = "Valid email required";
    if (form.password.length < 6)
      e.password = "Password must be at least 6 characters";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    onLogin({ email: form.email });
    navigate("/dashboard");   // ✅ Go to dashboard after login
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-br from-blue-50 to-white">
      <div className="w-full max-w-md p-8 bg-white border border-blue-100 shadow-xl rounded-3xl">

        {/* ✅ FIXED BACK BUTTON */}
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

        <h2 className="mb-1 text-2xl font-extrabold text-center text-slate-800">
          Welcome Back
        </h2>
        <p className="mb-8 text-sm text-center text-slate-400">
          Login to access your dashboard
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-slate-400" />
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="example@email.com"
                className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 ${
                  errors.email
                    ? "border-red-400 bg-red-50"
                    : "border-slate-200 bg-slate-50"
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-slate-400" />
              <input
                type={showPass ? "text" : "password"}
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="Enter your password"
                className={`w-full pl-10 pr-10 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 ${
                  errors.password
                    ? "border-red-400 bg-red-50"
                    : "border-slate-200 bg-slate-50"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute -translate-y-1/2 right-3 top-1/2 text-slate-400"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-colors shadow-md"
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-xs text-center text-slate-400">
          Don’t have an account?{" "}
          <span
  onClick={() => {
    navigate("/signup");
    window.scrollTo(0, 0);
  }}
  className="font-semibold text-blue-600 cursor-pointer hover:underline"
>
  Create one
</span>
        </p>
      </div>
    </div>
  );
}