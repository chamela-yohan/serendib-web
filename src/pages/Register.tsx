import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { MapPin, Eye, EyeOff, AlertCircle } from "lucide-react";
import { authApi } from "@/api/auth";
import { useAuth } from "@/contexts/AuthContext";
import { Compass, Landmark, Waves, TreePine, Anchor } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      login(data.token, data.user);
      navigate("/dashboard");
    },
  });

  const errMsg = (() => {
    const msg = (error as any)?.response?.data?.message ?? "";
    if (msg.toLowerCase().includes("email"))
      return "An account with this email already exists.";
    return "Something went wrong. Please try again.";
  })();

  return (
    <div className="min-h-[calc(100vh-64px)] flex">
      {/* Decorative left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-ocean-900 via-ocean-700 to-sand-700 items-center justify-center p-12 relative overflow-hidden">
        <div className="relative text-center">
          <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
            <Compass className="w-12 h-12 text-sand-400" />
          </div>
          <h2 className="font-display text-3xl font-bold text-white mb-3">
            Start your journey
          </h2>
          <p className="text-white/60 text-lg max-w-xs">
            Join thousands of travelers discovering Sri Lanka with AI.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            {[Landmark, Waves, TreePine, Anchor].map((Icon, i) => (
              <div
                key={i}
                className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center border border-white/10"
              >
                <Icon className="w-4 h-4 text-white/50" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-ocean-600 rounded-xl flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-ocean-950">
              Serendib <span className="text-ocean-600">AI</span>
            </span>
          </Link>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mb-1.5">
            Create account
          </h1>
          <p className="text-stone-500 text-sm sm:text-base mb-8">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-ocean-600 hover:text-ocean-700 font-medium"
            >
              Sign in
            </Link>
          </p>

          {isError && (
            <div className="flex items-start gap-2 bg-coral-50 border border-coral-100 text-coral-600 text-sm rounded-xl p-3 mb-5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              {errMsg}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              mutate(form);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">
                Full name
              </label>
              <input
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-cream-50 text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-ocean-300 focus:border-ocean-400 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-cream-50 text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-ocean-300 focus:border-ocean-400 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  minLength={6}
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-cream-200 bg-cream-50 text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-ocean-300 focus:border-ocean-400 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-ocean-600 hover:bg-ocean-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors mt-1"
            >
              {isPending ? "Creating account..." : "Create account"}
            </button>

            <p className="text-xs text-stone-400 text-center pt-1">
              By creating an account you agree to our terms of service.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
