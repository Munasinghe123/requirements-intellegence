import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import toast from "react-hot-toast";
import heroBgImg from "../../../Images/CaseStudies/hero-bg.jpeg";
import heroImg from "../../../Images/Hero/hero.png";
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
        [headingRef.current, subtextRef.current, ctaRef.current].filter(
          Boolean,
        ),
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
      className="hero relative h-screen min-h-[640px] w-full overflow-hidden rounded-b-4xl bg-[#03060B] text-white flex items-end"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 65% at 78% 36%, #072F3D 0%, #041922 42%, #02080E 75%, #000000 100%)",
      }}
    >
      {/* Subtle monochrome office backdrop with light depth-of-field */}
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

      {/* Giant REQINTEL watermark aligned edge-to-edge with hero content width */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-[34%] sm:bottom-[36%] lg:bottom-[50%] z-[1] w-full px-6 lg:px-30 overflow-hidden"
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

      {/* Foreground cutout subject on the right overlapping the watermark */}
      <img
        ref={subjectRef}
        src={heroImg}
        alt="Client and Business Analyst collaborating on requirements"
        className="pointer-events-none select-none hidden lg:block absolute bottom-0 right-4 xl:right-20 z-[2] h-[82%] xl:h-[90%] w-auto max-w-none object-contain object-right-bottom brightness-[0.68] saturate-[0.78] contrast-[1.08] drop-shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
      />

      {/* Seamless dark bottom vignette melting the cutout into #04070E below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-44 bg-gradient-to-t from-[#04070E] via-[#04070E]/70 to-transparent"
      />

      <div className="relative z-10 w-full px-6 lg:px-30 pt-24 pb-12 sm:pb-16 lg:pb-10">
        <div className="max-w-3xl space-y-8">
          <div className="space-y-5">
            <h1
              ref={headingRef}
              className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.12] tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="block">Where Clients</span>
              <span className="block">And Business Analysts</span>
              <span className="block text-cyan-300">
                Align on Every Requirement
              </span>
            </h1>

            <p
              ref={subtextRef}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/90"
            >
              Turn discovery calls and raw notes into structured specs - so
              analysts can flag gaps early and clients can review, clarify, and
              sign off in one shared workspace.
            </p>
          </div>

          <div ref={ctaRef} className="flex items-center gap-4 pt-2">
            {isAuthenticated ? (
              <button
                onClick={() => navigate(decideRoute(user))}
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 active:scale-95 cursor-pointer"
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
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 active:scale-95 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                style={{
                  background:
                    "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
                }}
              >
                <UserRound size={17} strokeWidth={2.5} />
                <span>
                  {guestLoading ? "Entering..." : "Continue as Guest"}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
