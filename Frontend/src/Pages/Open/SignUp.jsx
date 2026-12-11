import React, { useState, useEffect } from "react";
import { UserRound, Mail, KeyRound, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { authApi } from "../../api/api";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../Redux/UserSlice";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { decideRoute } from "../../components/DecideRoute";
import logo from "../../Images/logo.png";
import loginImg from "../../Images/SignUp/login.jpeg";
import registerImg from "../../Images/SignUp/register.jpeg";
import googleIcon from "../../Images/SignUp/google.png";

export default function SignUp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState(
    location.state?.mode === "login" ? "login" : "signup",
  );
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (location.state?.mode === "login") {
      setMode("login");
    } else if (location.state?.mode === "signup") {
      setMode("signup");
    }
  }, [location.state?.mode]);

  const isLogin = mode === "login";

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setShowPassword(false);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      setIsSubmitting(true);
      await authApi.post("/register", { name, email, password });
      setName("");
      setPassword("");
      toast.success("Account created! You can now sign in.");
      setMode("login");
    } catch (error) {
      const message =
        error.response?.data?.detail ||
        error.response?.data?.error ||
        "Registration failed";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await authApi.post(
        "/login",
        { email, password },
        { withCredentials: true },
      );

      setEmail("");
      setPassword("");
      dispatch(loginSuccess(response.data));
      toast.success("Successfully logged in!");
      navigate(decideRoute(response.data.user));
    } catch (error) {
      const message =
        error.response?.data?.detail ||
        error.response?.data?.error ||
        "Login failed";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGuestLogin = async () => {
    if (guestLoading || isSubmitting) return;
    try {
      setGuestLoading(true);
      const response = await authApi.post("/auth/guest");
      dispatch(loginSuccess(response.data));
      toast.success("Signed in as Guest!");
      navigate(decideRoute(response.data.user));
    } catch (error) {
      const message =
        error.response?.data?.detail ||
        error.response?.data?.error ||
        "Unable to start guest session";
      toast.error(message);
    } finally {
      setGuestLoading(false);
    }
  };

  return (
    <section className="min-h-screen lg:h-screen w-full bg-black text-white grid grid-cols-1 lg:grid-cols-6 overflow-hidden">
      {/* Left 4 columns: supporting image + editorial text */}
      <div className="hidden lg:block lg:col-span-4 p-4 xl:p-6">
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#03060B] p-10 xl:p-14"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 65% at 78% 36%, #072F3D 0%, #041922 42%, #02080E 75%, #000000 100%)",
          }}
        >
          <img
            src={loginImg}
            alt="Sign in to ReqIntel"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center brightness-[0.68] saturate-[0.78] contrast-[1.08] transition-opacity duration-500 ${
              isLogin ? "opacity-100" : "opacity-0"
            }`}
          />
          <img
            src={registerImg}
            alt="Create a ReqIntel account"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center brightness-[0.68] saturate-[0.78] contrast-[1.08] transition-opacity duration-500 ${
              isLogin ? "opacity-0" : "opacity-100"
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#02080E]/70 via-[#041922]/45 to-[#04070E]/90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#04070E] via-[#04070E]/70 to-transparent"
          />

          <div className="relative z-10 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md transition-colors hover:border-white/30 hover:text-white"
            >
              <ArrowLeft size={14} />
              <span>Back to home</span>
            </Link>
          </div>

          <div className="relative z-10 max-w-2xl">
            <h1
              className="text-3xl xl:text-4xl font-bold capitalize leading-[1.2] tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {isLogin
                ? "Enter your credentials to open your workspace."
                : "Get started with ReqIntel in seconds"}
            </h1>
          </div>
        </div>
      </div>

      {/* Right 2 columns: auth form */}
      <div className="lg:col-span-2 flex flex-col justify-center bg-black px-7 py-12 sm:px-12 lg:px-9 xl:px-12 overflow-y-auto">
        <div className="mx-auto w-full max-w-sm">
          {/* Mobile header */}
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Link to="/">
              <img src={logo} alt="ReqIntel" className="h-8 w-auto" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
            >
              <ArrowLeft size={14} />
              <span>Home</span>
            </Link>
          </div>

          <div>
            <h2
              className="text-2xl xl:text-[26px] font-bold tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {isLogin ? "Sign In" : "Create Account"}
            </h2>
          </div>

          <form
            onSubmit={isLogin ? handleLogin : handleRegister}
            className="mt-7 space-y-4"
          >
            {!isLogin && (
              <div>
                <label
                  htmlFor="signup-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Full Name
                </label>
                <div className="relative">
                  <UserRound
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <input
                    id="signup-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-[#0A0A0A] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-300/50"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="w-full rounded-xl border border-white/10 bg-[#0A0A0A] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-300/50"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Password
              </label>
              <div className="relative">
                <KeyRound
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  className="w-full rounded-xl border border-white/10 bg-[#0A0A0A] py-3 pl-10 pr-11 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-300/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || guestLoading}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full py-3 text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              style={{
                background:
                  "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
              }}
            >
              {isSubmitting
                ? isLogin
                  ? "Signing in..."
                  : "Creating account..."
                : isLogin
                  ? "Sign In"
                  : "Sign Up"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.08]" />
            <span className="text-[11px] uppercase tracking-wider text-slate-500">
              or
            </span>
            <div className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => toast("Google OAuth is not configured yet.")}
              className="flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 bg-[#040912]/90 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wide text-white/95 transition-all duration-300 hover:border-white/40 hover:bg-[#071624] hover:text-cyan-100 active:scale-95 cursor-pointer"
            >
              <img
                src={googleIcon}
                alt="Google"
                className="h-4 w-4 object-contain"
              />
              <span>Continue with Google</span>
            </button>

            <button
              type="button"
              onClick={handleGuestLogin}
              disabled={guestLoading || isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-transparent py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wide text-slate-300 transition-all duration-300 hover:border-white/40 hover:bg-[#071624] hover:text-cyan-100 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <UserRound size={15} />
              <span>{guestLoading ? "Entering..." : "Try as Guest"}</span>
            </button>
          </div>

          <p className="mt-7 text-center text-xs text-slate-400">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => switchMode(isLogin ? "signup" : "login")}
              className="font-semibold text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
