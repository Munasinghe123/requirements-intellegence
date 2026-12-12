import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { UserRound } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import toast from "react-hot-toast";
import heroBgImg from "../../../Images/CaseStudies/hero-bg.jpeg";
import heroImg from "../../../Images/Hero/hero.png";
import laptopImg from "../../../Images/Hero/laptop.jpg";
import { authApi } from "../../../api/api";
import { loginSuccess } from "../../../Redux/UserSlice";
import { decideRoute } from "../../../components/DecideRoute";

function Hero() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [guestLoading, setGuestLoading] = useState(false);

  const heroRef = useRef(null);
  const watermarkRef = useRef(null);
  const subjectRef = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const ctaRef = useRef(null);
  const badgeRef = useRef(null);
  const socialsRef = useRef(null);

  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
  const user = useSelector((state) => state.user.userInfo);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        watermarkRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
      );

      gsap.fromTo(
        subjectRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, delay: 0.12, ease: "power3.out" },
      );

      gsap.fromTo(
        [
          headingRef.current,
          subtextRef.current,
          ctaRef.current,
          badgeRef.current,
          socialsRef.current,
        ].filter(Boolean),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.18,
          ease: "power3.out",
        },
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleGuestLogin = async () => {
    if (guestLoading) return;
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
    <section
      ref={heroRef}
      className="hero relative min-h-screen lg:h-screen lg:min-h-[640px] w-full overflow-hidden rounded-b-4xl bg-[#03060B] text-white flex flex-col justify-end"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 65% at 78% 36%, #072F3D 0%, #041922 42%, #02080E 75%, #000000 100%)",
      }}
    >
      <img
        src={heroBgImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center grayscale opacity-20 brightness-75 contrast-110 blur-[1.5px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#02080E]/70 via-[#041922]/45 to-[#04070E]/90"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-[1]"
      >
        <div className="absolute inset-y-0 left-4 lg:left-20 w-px bg-gradient-to-b from-cyan-100/[0.09] via-cyan-100/[0.07] to-transparent" />
        <div className="absolute inset-y-0 right-4 lg:right-20 w-px bg-gradient-to-b from-cyan-100/[0.09] via-cyan-100/[0.07] to-transparent" />
        <div className="absolute inset-x-0 bottom-16 lg:bottom-[6.75rem] h-px bg-cyan-100/[0.08]" />
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute right-[3.85rem] bottom-[7.25rem] z-[1] text-[11px] tracking-[0.08em] text-cyan-100/45 [writing-mode:vertical-rl] rotate-180"
      >
        Clarity before code
      </span>

      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-[34%] sm:bottom-[36%] lg:bottom-[55%] z-[1] w-full px-6 lg:px-30 overflow-hidden"
      >
        <svg
          viewBox="0 0 960 155"
          className="block w-full h-auto overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient
              id="hero-reqintel-grad"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#CFFAFE" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#CFFAFE" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#A5F3FC" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="142"
            textLength="960"
            lengthAdjust="spacing"
            fill="url(#hero-reqintel-grad)"
            fontWeight="700"
            fontSize="188"
            style={{ fontFamily: "var(--font-display)" }}
          >
            REQINTEL
          </text>
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-44 bg-gradient-to-t from-[#04070E] via-[#04070E]/70 to-transparent"
      />

      <div className="w-full flex-1 lg:h-full px-6 lg:px-30 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-6">
        <div className="relative z-10 lg:col-span-7 self-end pt-24 pb-20 sm:pb-24 lg:pb-28 space-y-8">
          <div className="space-y-5">
            <h1
              ref={headingRef}
              className="text-4xl sm:text-5xl lg:text-[clamp(2.25rem,3.4vw,3.75rem)] font-bold leading-[1.12] tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="block">Where Clients &amp; Analysts</span>
              <span className="block text-cyan-300">
                Align on Every Requirement
              </span>
            </h1>

            <p
              ref={subtextRef}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/90"
            >
              Turn discovery calls into structured specs so analysts flag gaps
              early and clients sign off in one workspace
            </p>
          </div>

          <div ref={ctaRef} className="flex items-center gap-4 pt-2">
            {isAuthenticated ? (
              <button
                onClick={() => navigate(decideRoute(user))}
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-black transition-all duration-300 hover:brightness-110 active:scale-95 cursor-pointer"
                style={{
                  background:
                    "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
                }}
              >
                <UserRound size={17} strokeWidth={2.5} />
                <span>Dashboard</span>
              </button>
            ) : (
              <button
                onClick={handleGuestLogin}
                disabled={guestLoading}
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-black transition-all duration-300 hover:brightness-110 active:scale-95 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                style={{
                  background:
                    "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
                }}
              >
                <UserRound size={17} strokeWidth={2.5} />
                <span>
                  {guestLoading ? "Entering..." : "Continue As Guest"}
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="relative z-[2] hidden lg:flex lg:col-span-5 h-full items-end justify-end pointer-events-none select-none">
          <img
            ref={subjectRef}
            src={heroImg}
            alt="Client and Business Analyst collaborating on requirements"
            className="h-[82%] xl:h-[100%] max-h-full w-auto max-w-full object-contain object-bottom brightness-[0.68] saturate-[0.78] contrast-[1.08] drop-shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
          />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 lg:bottom-8 z-10 px-6 lg:px-30 flex items-end justify-between gap-4">
        <div
          ref={socialsRef}
          className="pointer-events-auto flex items-center gap-5"
        >
          
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-lg text-white/65 hover:text-cyan-300 hover:scale-110 transition-all"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
            className="text-lg text-white/65 hover:text-cyan-300 hover:scale-110 transition-all"
          >
            <FaXTwitter />
          </a>
        </div>

        <div
          ref={badgeRef}
          className="pointer-events-auto hidden lg:flex items-center gap-3.5 rounded-2xl bg-[#F7F9FA]/95 backdrop-blur-md pl-2.5 pr-6 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.45)]"
        >
          <img
            src={laptopImg}
            alt="Requirements workspace on laptop"
            className="h-12 w-16 shrink-0 rounded-xl object-cover brightness-[0.68] saturate-[0.8] contrast-[1.08]"
          />
          <div className="flex items-center gap-2.5">
            <p
              className="text-3xl font-bold leading-none tracking-tight text-slate-900"
              style={{ fontFamily: "var(--font-display)" }}
            >
              93%
            </p>
            <p className="text-xs font-medium leading-tight text-slate-500">
              <span className="block">Requirements</span>
              <span className="block">captured</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
