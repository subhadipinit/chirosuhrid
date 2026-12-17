import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { isSupabaseConfigured } from "@/lib/supabase";
import { Lock, Mail, Eye, EyeOff, ArrowLeft, Shield, Cloud, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isCloud = isSupabaseConfigured();

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || "/admin";

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const res = await login(email, password);
    setIsSubmitting(false);

    if (res.success) {
      navigate(from, { replace: true });
    } else {
      setErrorMessage(res.error || "Failed to sign in. Please verify your credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] text-stone-900 flex flex-col justify-between selection:bg-stone-900 selection:text-white">
      {/* Top Bar Navigation */}
      <header className="py-4 px-6 md:px-10 max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-stone-950 bg-white px-3 py-1.5 rounded-md border border-stone-200 hover:bg-stone-50 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 stroke-[1.6]" />
          <span>Return to Website</span>
        </Link>

        {/* Database Status Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-normal border border-stone-200 bg-white text-stone-600">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
          <Cloud className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
          <span>Supabase Auth Live</span>
        </div>
      </header>

      {/* Main Login Presentation */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          {/* Brand Header */}
          <div className="text-center mb-6">
            <Link to="/" className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-stone-900 text-stone-100 mb-3 hover:bg-stone-800 transition-colors">
              <Shield className="w-5 h-5 stroke-[1.8]" />
            </Link>

            <h1 className="text-xl font-semibold tracking-tight text-stone-900">
              Admin Portal
            </h1>
            <p className="text-stone-500 text-xs mt-1">
              Sign in with your verified administrative credentials
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-lg border border-stone-200/80 p-6 sm:p-7 shadow-2xs">
            {errorMessage && (
              <div className="mb-4 p-3 rounded-md bg-rose-50 border border-rose-200/80 text-rose-800 text-xs font-medium leading-relaxed">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="text-xs font-medium text-stone-700 block mb-1.5"
                >
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 stroke-[1.6]" />
                  <Input
                    id="admin-email"
                    type="email"
                    required
                    placeholder="admin@suhrid.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-9 pl-9 pr-3 rounded-md border-stone-300 text-xs focus:border-stone-500 focus:ring-stone-400/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="text-xs font-medium text-stone-700 block mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 stroke-[1.6]" />
                  <Input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-9 pl-9 pr-10 rounded-md border-stone-300 text-xs focus:border-stone-500 focus:ring-stone-400/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-9 bg-stone-900 hover:bg-stone-800 text-white rounded-md font-medium text-xs transition-colors gap-1.5 shadow-2xs"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>Verifying credentials...</span>
                    </div>
                  ) : (
                    <>
                      <span>Sign In to Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.6]" />
                    </>
                  )}
                </Button>
              </div>
            </form>

            <div className="mt-5 pt-3.5 border-t border-stone-100 text-center">
              <p className="text-[11px] text-stone-400 flex items-center justify-center gap-1.5 font-mono">
                <Shield className="w-3 h-3 text-stone-400 stroke-[1.6]" />
                Protected by Supabase Authentication
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-stone-400 font-mono">
        <p>&copy; {new Date().getFullYear()} Chirosuhrid Social Welfare Society · Operations Console</p>
      </footer>
    </div>
  );
};

export default AdminLogin;
