import React, { useState } from "react";
import { LogIn, Mail, MapPin, UserRound } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { authApi } from "../../../api/api";
import { loginSuccess } from "../../../Redux/UserSlice";
import { decideRoute } from "../../../components/DecideRoute";
import { CORE_VALUES, DEVELOPER, USP_ITEMS, VISION } from "./aboutData";
import heroBgImg from "../../../Images/CaseStudies/hero-bg.jpeg";

export default function AboutContent() {
  const [guestLoading, setGuestLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
  const user = useSelector((state) => state.user.userInfo);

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
    <div className="w-full px-6 lg:px-30 py-20 sm:py-24 space-y-24">
      {/* 2. Brand Story */}
      <section className="about-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 border-b border-white/[0.08] pb-20">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-cyan-300/85">
            Brand Story
          </p>
          <h2
            className="mt-3 text-2xl sm:text-3xl font-bold uppercase leading-[1.16] tracking-tight text-white"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Why ReqIntel <span className="text-cyan-300">Exists</span>
          </h2>
        </div>

        <div className="lg:col-span-8 space-y-5 text-sm sm:text-base leading-relaxed text-slate-300/90 max-w-3xl">
          <p>
            Software projects rarely fail because developers can&apos;t write
            good code. They stall because critical requirements live inside
            unstructured calls, scattered voice notes, and vague wishes like
            &ldquo;make it fast&rdquo; or &ldquo;keep it secure.&rdquo;
          </p>
          <p>
            By the time those misunderstandings surface, teams are already deep
            into development — burning sprint cycles on rework, missed edge
            cases, and endless revision threads.
          </p>
          <p>
            ReqIntel was created to fix the very beginning of software delivery:
            capturing stakeholder discussions, structuring Functional and
            Non-Functional requirements automatically, surfacing ambiguities
            early, and giving clients a clear place to review and sign off
            before engineering begins.
          </p>
        </div>
      </section>

      {/* 3. Vision & Core Values */}
      <section className="about-reveal border-b border-white/[0.08] pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-cyan-300/85">
              Vision &amp; Core Values
            </p>
            <h2
              className="mt-3 text-2xl sm:text-3xl xl:text-4xl font-bold uppercase leading-[1.15] tracking-tight text-white"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              What Guides <span className="text-cyan-300">Every Decision</span>
            </h2>
          </div>

          <div className="lg:col-span-7 border-l-2 border-cyan-300/60 pl-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Our Vision
            </p>
            <p className="mt-2 text-base sm:text-lg font-medium leading-relaxed text-white">
              {VISION}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_VALUES.map((item) => (
            <article
              key={item.id}
              className="rounded-[22px] border border-white/[0.08] bg-[#070C17] p-7 sm:p-8 transition-colors duration-300 hover:border-white/20"
            >
              <span
                className="text-xs font-semibold tracking-widest text-cyan-300/80"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {item.id}
              </span>
              <h3
                className="mt-4 text-lg sm:text-xl font-bold uppercase tracking-tight text-white"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. USP & What We Do */}
      <section className="about-reveal border-b border-white/[0.08] pb-20">
        <div className="mb-12 lg:mb-14 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-cyan-300/85">
            USP &amp; What We Do
          </p>
          <h2
            className="mt-3 text-2xl sm:text-3xl xl:text-4xl font-bold uppercase leading-[1.15] tracking-tight text-white"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Built Different From{" "}
            <span className="text-cyan-300">Note-Takers</span>
          </h2>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {USP_ITEMS.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-7 sm:py-8 items-start"
            >
              <div className="lg:col-span-2 flex items-center gap-3">
                <span
                  className="text-xs font-semibold tracking-widest text-white/40"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  {item.id}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  {item.tag}
                </span>
              </div>

              <h3
                className="lg:col-span-4 text-base sm:text-lg font-bold uppercase leading-snug tracking-tight text-white"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {item.title}
              </h3>

              <p className="lg:col-span-6 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Developer Details */}
      <section className="about-reveal rounded-[28px] border border-white/[0.09] bg-[#070C17] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 min-h-[260px] lg:min-h-full bg-[#050912] border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-col items-center justify-center p-8 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-400">
            <UserRound size={36} strokeWidth={1.6} />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500">
            Developer Portrait
          </p>
          <p className="mt-1 text-[11px] text-slate-600">
            Drop a photo in Images/About/ anytime
          </p>
        </div>

        <div className="lg:col-span-8 p-8 sm:p-10 xl:p-12 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-cyan-300/85">
              Developer
            </p>
            <h2
              className="mt-3 text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              {DEVELOPER.name}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
              <span>{DEVELOPER.role}</span>
              <span className="text-white/20">•</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-cyan-300/80" />
                {DEVELOPER.location}
              </span>
            </div>

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-slate-300/90 max-w-2xl">
              {DEVELOPER.bio}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6">
            <a
              href={DEVELOPER.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-lg text-slate-400 transition-colors hover:text-cyan-300"
            >
              <FaGithub />
            </a>
            <a
              href={DEVELOPER.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-lg text-slate-400 transition-colors hover:text-cyan-300"
            >
              <FaLinkedin />
            </a>
            <a
              href={DEVELOPER.socials.x}
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="text-lg text-slate-400 transition-colors hover:text-cyan-300"
            >
              <FaXTwitter />
            </a>
            <a
              href={`mailto:${DEVELOPER.email}`}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-white"
            >
              <Mail size={14} />
              <span>{DEVELOPER.email}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. Closing CTA Banner (matching Case Studies CTA) */}
      <section
        className="about-reveal relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#050912] p-8 sm:p-12 xl:p-16"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 85% at 88% 50%, #072F3D 0%, #04161F 46%, #050912 100%)",
        }}
      >
        <img
          src={heroBgImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center grayscale opacity-[0.12] brightness-75 contrast-110 blur-[1px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04070E]/90 via-[#04070E]/65 to-transparent"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-8">
            <h2
              className="text-3xl sm:text-5xl xl:text-[54px] font-bold uppercase leading-[1.08] tracking-tight text-white"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              Start Your Next Project With{" "}
              <span className="text-cyan-300">Clear Specs.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
            <div className="flex flex-col items-stretch gap-3 w-full sm:w-56">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => navigate(decideRoute(user))}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 active:scale-95 cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
                  }}
                >
                  <UserRound size={16} strokeWidth={2.5} />
                  <span>Open Dashboard</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleGuestLogin}
                    disabled={guestLoading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
                    }}
                  >
                    <UserRound size={16} strokeWidth={2.5} />
                    <span>{guestLoading ? "Entering..." : "Try as Guest"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      navigate("/signup", { state: { mode: "signup" } })
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-black/40 px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-white/45 hover:bg-white/[0.08] active:scale-95 cursor-pointer"
                  >
                    <LogIn size={16} strokeWidth={2.5} />
                    <span>Sign Up</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
