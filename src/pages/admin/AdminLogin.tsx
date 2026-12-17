import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useCMS } from "@/context/CMSContext";
import { Lock, Mail, Eye, EyeOff, ArrowLeft, HeartHandshake, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ADMIN_BTN_PRIMARY, ADMIN_BTN_SECONDARY, ADMIN_CARD_CLS, ADMIN_INPUT_CLS } from "./components/adminStyles";

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { login, isAuthenticated } = useAuth();
  const { siteSettings } = useCMS();
  const navigate = useNavigate();
  const location = useLocation();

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
      setErrorMessage(res.error || "Could not sign in. Please check your email and password.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9F8] text-secondary flex flex-col justify-between selection:bg-primary/20 selection:text-primary-dark">
      {/* Top Bar Navigation */}
      <header className="py-5 px-6 md:px-10 max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link to="/" className={ADMIN_BTN_SECONDARY}>
          <ArrowLeft className="w-4 h-4 stroke-[1.7] text-primary" />
          <span>Back to Website</span>
        </Link>

        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border border-emerald-200 bg-emerald-50 text-primary-dark">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>Staff Access</span>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          {/* Brand Header */}
          <div className="text-center mb-6">
            <Link
              to="/"
              className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary text-white mb-4 shadow-sm hover:bg-primary-dark transition-colors"
            >
              <HeartHandshake className="w-6 h-6 stroke-[1.7]" />
            </Link>

            <h1 className="text-2xl font-poppins font-semibold tracking-tight text-secondary">
              {siteSettings.siteName || "SUHRID"} Staff Portal
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Sign in with your team email and password to manage the website
            </p>
          </div>

          {/* Form Card */}
          <div className={`${ADMIN_CARD_CLS} p-6 sm:p-8`}>
            {errorMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm leading-relaxed">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="text-sm font-medium text-secondary block mb-1.5"
                >
                  Staff Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.6]" />
                  <Input
                    id="admin-email"
                    type="email"
                    required
                    placeholder="name@suhrid.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`${ADMIN_INPUT_CLS} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="text-sm font-medium text-secondary block mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.6]" />
                  <Input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${ADMIN_INPUT_CLS} pl-10 pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-secondary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full h-11 ${ADMIN_BTN_PRIMARY}`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>Signing in...</span>
                    </div>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="w-4 h-4 stroke-[1.8]" />
                    </>
                  )}
                </Button>
              </div>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-primary stroke-[1.7]" />
                Authorized NGO Team Access Only
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-5 text-center text-xs text-slate-400">
        <p>&copy; {new Date().getFullYear()} Chirosuhrid Social Welfare Society · Staff Portal</p>
      </footer>
    </div>
  );
};

export default AdminLogin;
