import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UserRound, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { authApi } from "../../../api/api";
import { loginSuccess } from "../../../Redux/UserSlice";
import { decideRoute } from "../../../components/DecideRoute";
import joinUsImg from "../../../Images/JoinUs/joinUs.jpeg";

gsap.registerPlugin(ScrollTrigger);

function JoinUs({ className }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [guestLoading, setGuestLoading] = useState(false);

  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
  const user = useSelector((state) => state.user.userInfo);

  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const ctaRef = useRef(null);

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [headingRef.current, subtextRef.current, ctaRef.current].filter(
          Boolean,
        ),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
            refreshPriority: 5,
          },
        },
      );
    }, sectionRef);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative z-10 flex h-screen min-h-[640px] w-full items-end overflow-hidden rounded-b-4xl border-b border-white/15 bg-[#03060B] text-white shadow-[0_24px_60px_rgba(0,0,0,0.85)] ${className || ""}`}
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 65% at 78% 36%, #072F3D 0%, #041922 42%, #02080E 75%, #000000 100%)",
      }}
    >
      {/* Full-screen backdrop image */}
      <img
        src={joinUsImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center brightness-[0.68] saturate-[0.78] contrast-[1.08]"
      />

      {/* Same vertical gradient overlay used in the hero sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#02080E]/70 via-[#041922]/45 to-[#04070E]/90"
      />

      {/* Seamless top & bottom dark vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-32 bg-gradient-to-b from-[#04070E] via-[#04070E]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-44 bg-gradient-to-t from-[#04070E] via-[#04070E]/70 to-transparent"
      />

      {/* Left-aligned content */}
      <div className="relative z-10 w-full px-6 lg:px-30 pt-24 pb-14 sm:pb-18 lg:pb-20">
        <div className="max-w-3xl space-y-8">
          <div className="space-y-5">
            <h2
              ref={headingRef}
              className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.12] tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="block">Ready to Ship</span>
              <span className="block">Requirements Without</span>
              <span className="block text-cyan-300">The Guesswork?</span>
            </h2>

            <p
              ref={subtextRef}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/90"
            >
              Try the workspace instantly as a guest, or sign up in seconds.
            </p>
          </div>

          <div
            ref={ctaRef}
            className="grid grid-cols-1 sm:inline-grid sm:grid-cols-2 gap-4 pt-2"
          >
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => navigate(decideRoute(user))}
                className="w-full whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 active:scale-95 cursor-pointer"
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
                type="button"
                onClick={handleGuestLogin}
                disabled={guestLoading}
                className="w-full whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 active:scale-95 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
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

            <button
              type="button"
              onClick={() =>
                navigate("/signup", { state: { mode: "signup" } })
              }
              className="w-full whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-black/45 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-white/95 backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-black/65 hover:text-cyan-100 active:scale-95 cursor-pointer"
            >
              <LogIn size={16} strokeWidth={2.5} />
              <span>Create New Account</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JoinUs;
