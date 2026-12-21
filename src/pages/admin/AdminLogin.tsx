import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useCMS } from "@/context/CMSContext";
import { Lock, Mail, Eye, EyeOff, ArrowLeft, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { resolveBrandDisplayName } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import teamImage from "@/assets/team.jpeg";
import { ADMIN_BTN_PRIMARY, ADMIN_INPUT_CLS } from "./components/adminStyles";

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { login, isAuthenticated } = useAuth();
  const { siteSettings, siteContent } = useCMS();
  const navigate = useNavigate();
  const location = useLocation();

  const fromState = (location.state as { from?: { pathname?: string; search?: string } })?.from;
  const from = fromState?.pathname
    ? `${fromState.pathname}${fromState.search || ""}`
    : "/admin";
  const siteName = resolveBrandDisplayName(siteSettings.siteName);

  useEffect(() => {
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
      setErrorMessage(
        res.error || "Could not sign in. Please check your email and password."
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAFBF9] text-secondary selection:bg-primary/20 selection:text-primary-dark">
      {/* Left Visual Column (Desktop) */}
      <aside className="hidden lg:flex lg:w-[46%] xl:w-[44%] relative bg-[#0B121E] text-white flex-col justify-between p-10 overflow-hidden shrink-0">
        <img
          src={teamImage}
          alt={`${siteName} field team`}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B121E] via-[#0B121E]/45 to-[#0B121E]/80" />

        {/* Top Navigation */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link to="/" aria-label={siteName} className="inline-flex items-center group">
            <BrandLogo
              variant="light"
              size="footer"
              siteName={siteSettings.siteName}
              customLogoSrc={siteSettings.siteLogo}
              className="transition-opacity duration-200 group-hover:opacity-90"
            />
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Back to website</span>
          </Link>
        </div>

        {/* Bottom Statement */}
        <div className="relative z-10 max-w-md space-y-3">
          <h2 className="font-poppins font-semibold text-2xl xl:text-3xl leading-snug text-white">
            Share field stories, health camps, and center updates with your community.
          </h2>
          <p className="text-xs text-slate-300">
            {siteContent.chrome.footerRegdLine}
          </p>
        </div>
      </aside>

      {/* Right Sign-In Canvas */}
      <div className="flex-1 flex flex-col justify-between px-6 py-6 sm:px-10 sm:py-8">
        {/* Mobile Header */}
        <header className="flex lg:hidden items-center justify-between">
          <Link to="/" aria-label={siteName} className="inline-flex items-center">
            <BrandLogo
              variant="dark"
              size="sm"
              siteName={siteSettings.siteName}
              customLogoSrc={siteSettings.siteLogo}
            />
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-secondary transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Website</span>
          </Link>
        </header>

        {/* Centered Minimal Form */}
        <main className="flex-1 flex items-center justify-center py-10">
          <div className="w-full max-w-sm">
            <div className="mb-7">
              <h1 className="font-poppins font-semibold text-2xl sm:text-3xl tracking-tight text-secondary">
                Staff sign in
              </h1>
              <p className="text-sm text-slate-500 mt-1.5">
                Enter your team email and password to open the editor
              </p>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm leading-relaxed"
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="text-sm font-medium text-secondary block mb-1.5"
                >
                  Staff email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.5]" />
                  <Input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="name@suhrid.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`${ADMIN_INPUT_CLS} h-11 pl-10`}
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
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.5]" />
                  <Input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${ADMIN_INPUT_CLS} h-11 pl-10 pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-secondary transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4 stroke-[1.5]" />
                    ) : (
                      <Eye className="w-4 h-4 stroke-[1.5]" />
                    )}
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
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>Signing in...</span>
                    </span>
                  ) : (
                    <>
                      <span>Sign in</span>
                      <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </main>

        {/* Quiet Footer Note */}
        <footer className="text-xs text-slate-400 text-center lg:text-right">
          &copy; {new Date().getFullYear()} {siteName} Staff Portal
        </footer>
      </div>
    </div>
  );
};

export default AdminLogin;
