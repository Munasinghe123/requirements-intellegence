import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  HelpCircle,
  MessageSquareQuote,
  X,
  LogIn,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { authApi } from "../../../api/api";
import { loginSuccess } from "../../../Redux/UserSlice";
import { decideRoute } from "../../../components/DecideRoute";
import { FILTERS } from "./caseStudiesData";
import heroBgImg from "../../../Images/CaseStudies/hero-bg.jpeg";

export default function CaseStudiesList({
  studiesRef,
  activeFilter,
  onFilterChange,
  filteredCases,
}) {
  const [selectedCase, setSelectedCase] = useState(null);
  const [guestLoading, setGuestLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
  const user = useSelector((state) => state.user.userInfo);

  useEffect(() => {
    if (!selectedCase) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCase(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCase]);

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
    <>
      <div
        ref={studiesRef}
        className="w-full px-6 lg:px-30 pt-20 sm:pt-24 pb-24"
      >
        {/* Filter bar */}
        <div className="border-b border-white/[0.08] pb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <h2
            className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Domain <span className="text-cyan-300">Walkthroughs</span>
          </h2>

          <div className="flex flex-wrap items-center sm:justify-end gap-2 sm:gap-3 shrink-0">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => onFilterChange(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? "bg-white text-[#04070E] font-semibold"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-bleed cinematic case study cards */}
        <div className="mt-14 space-y-8">
          {filteredCases.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedCase(item)}
              className="cs-reveal group relative min-h-[460px] xl:min-h-[520px] w-full overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#060B14] flex flex-col justify-between p-7 sm:p-10 xl:p-12 cursor-pointer transition-colors duration-300 hover:border-white/25"
            >
              <img
                src={item.image}
                alt={item.title}
                style={{ objectPosition: item.objectPosition }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[0.62] saturate-[0.88] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070E] via-[#04070E]/65 via-45% to-[#04070E]/30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04070E]/85 via-[#04070E]/30 to-transparent"
              />

              {/* Top metadata */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-3">
                  <span
                    className="text-xs font-semibold tracking-widest text-white/60"
                    style={{ fontFamily: "Orbitron, sans-serif" }}
                  >
                    {item.id}
                  </span>
                  <span className="h-px w-6 bg-white/25" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                    {item.domain}
                  </span>
                </div>

                <span className="hidden sm:inline-flex items-center rounded-full border border-white/15 bg-black/40 px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-md">
                  Case Study
                </span>
              </div>

              {/* Bottom editorial copy + arrow */}
              <div className="relative z-10 mt-auto flex items-end justify-between gap-6 pt-16">
                <div className="max-w-2xl">
                  <h2
                    className="text-2xl sm:text-3xl xl:text-4xl font-bold uppercase leading-[1.12] tracking-tight text-white"
                    style={{ fontFamily: "Orbitron, sans-serif" }}
                  >
                    {item.title}
                  </h2>
                  <p className="mt-3.5 max-w-xl text-sm sm:text-[15px] leading-relaxed text-slate-300/90">
                    {item.summary}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#04070E]"
                >
                  <ArrowUpRight
                    size={20}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Architectural closing CTA bookending the Hero */}
        <section
          className="relative mt-24 overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#050912] p-8 sm:p-12 xl:p-16"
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
                Run ReqIntel <br/> On Your{" "}
                <span className="text-cyan-300">Next Call.</span>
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
                      <span>
                        {guestLoading ? "Entering..." : "Try as Guest"}
                      </span>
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

      {/* Editorial Breakdown Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setSelectedCase(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-[26px] border border-white/15 bg-[#070C17] text-white shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
          >
            {/* Modal hero banner */}
            <div className="relative h-48 sm:h-56 w-full overflow-hidden">
              <img
                src={selectedCase.image}
                alt={selectedCase.title}
                style={{ objectPosition: selectedCase.objectPosition }}
                className="h-full w-full object-cover brightness-[0.6] contrast-[1.05]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070C17] via-[#070C17]/55 to-black/30"
              />

              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close breakdown"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black cursor-pointer"
              >
                <X size={17} />
              </button>

              <div className="absolute bottom-5 left-6 right-6 sm:left-8 sm:right-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                  {selectedCase.domain} · Case {selectedCase.id}
                </span>
                <h3
                  id="case-modal-title"
                  className="mt-1.5 text-xl sm:text-2xl font-bold uppercase leading-tight text-white"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  {selectedCase.title}
                </h3>
              </div>
            </div>

            {/* Modal body: clean 3-stage artifact flow */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  The Challenge
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {selectedCase.breakdown.challenge}
                </p>
              </div>

              <div className="space-y-4 border-l border-white/15 pl-5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    <MessageSquareQuote size={14} />
                    <span>01 · Raw Meeting Excerpt</span>
                  </div>
                  <p className="mt-2 text-sm italic leading-relaxed text-slate-200">
                    {selectedCase.breakdown.rawExcerpt}
                  </p>
                </div>

                <div className="pt-2">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    <HelpCircle size={14} />
                    <span>02 · Ambiguity Question Generated</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedCase.breakdown.ambiguityQuestion}
                  </p>
                </div>

                <div className="pt-2">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                    <CheckCircle2 size={14} />
                    <span>03 · Client-Approved Requirement</span>
                  </div>
                  <p className="mt-2 rounded-xl border border-white/10 bg-[#04070E] p-4 text-sm leading-relaxed text-white">
                    {selectedCase.breakdown.approvedSpec}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Why It Matters
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {selectedCase.breakdown.outcome}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
