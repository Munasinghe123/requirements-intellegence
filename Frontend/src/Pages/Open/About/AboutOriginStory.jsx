import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ORIGIN_STORY } from "./aboutData";
import sparkImg from "../../../Images/About/planning.jpg";
import prototypeImg from "../../../Images/About/developer.jpg";
import aheadImg from "../../../Images/About/workspace.jpg";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_IMAGES = [sparkImg, prototypeImg, aheadImg];

export default function AboutOriginStory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const pinRef = useRef(null);
  const progressBarRef = useRef(null);
  const triggerRef = useRef(null);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!pinRef.current || !progressBarRef.current) return;

      gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: "left center" });

      const st = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: "+=1900",
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(progressBarRef.current, { scaleX: p });

          const nextIdx = Math.min(
            ORIGIN_STORY.length - 1,
            Math.floor(p * ORIGIN_STORY.length),
          );
          if (nextIdx !== activeIndexRef.current) {
            activeIndexRef.current = nextIdx;
            setActiveIndex(nextIdx);
          }
        },
      });

      triggerRef.current = st;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      return () => {
        triggerRef.current = null;
        st.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleYearClick = (idx) => {
    const st = triggerRef.current;
    if (st && window.innerWidth >= 1024) {
      const targetProgress =
        idx === 0 ? 0.02 : idx / ORIGIN_STORY.length + 0.04;
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    } else {
      activeIndexRef.current = idx;
      setActiveIndex(idx);
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: (idx + 1) / ORIGIN_STORY.length,
          duration: 0.4,
          ease: "power2.out",
        });
      }
    }
  };

  return (
    <section className="relative w-full bg-[#04070E] text-white">
      <div className="px-6 lg:px-30 pt-12 sm:pt-14 pb-6 lg:pb-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
        <div className="flex flex-col gap-3">
          <h3 className="text-xs text-white/60">How it started</h3>
          <h2
            className="text-3xl sm:text-4xl xl:text-5xl font-bold text-left leading-[1.15] tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Built From A <span className="text-cyan-300">Real</span>
            <br />
            Engineering <span className="text-cyan-300">Bottleneck</span>
          </h2>
        </div>

        <p
          className="max-w-md text-sm sm:text-base leading-relaxed text-slate-300/90"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          No corporate myth - just a recurring problem in software discovery
          that pushed us to build a calmer, clearer way to align
        </p>
      </div>

      {/* Full-Screen Pinned Year Timeline + Content */}
      <div
        ref={pinRef}
        className="w-full lg:h-screen lg:min-h-[640px] flex flex-col justify-between px-6 lg:px-30 py-10 sm:py-12 lg:py-14 bg-[#04070E] overflow-hidden"
      >
        <div className="shrink-0">
          <div
            role="tablist"
            aria-label="ReqIntel timeline"
            className="grid grid-cols-3"
          >
            {ORIGIN_STORY.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.year}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleYearClick(idx)}
                  className="group text-left cursor-pointer focus:outline-none"
                >
                  <span
                    className={`block text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-white/25 group-hover:text-white/55"
                    }`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.year}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Continuous Progress Track */}
          <div className="relative mt-5 sm:mt-6 h-2 flex items-center">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 h-px bg-white/15"
            />
            <div
              ref={progressBarRef}
              aria-hidden="true"
              className="absolute inset-x-0 h-[1.5px] bg-cyan-300 origin-left"
              style={{
                transform: `scaleX(${(activeIndex + 1) / ORIGIN_STORY.length})`,
              }}
            />

            <div className="relative z-10 grid grid-cols-3 w-full">
              {ORIGIN_STORY.map((item, idx) => {
                const isReached = idx <= activeIndex;
                const isCurrent = idx === activeIndex;
                return (
                  <div key={item.year} className="flex items-center">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? "bg-cyan-300 scale-125"
                          : isReached
                            ? "bg-cyan-300"
                            : "bg-white/25"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Year Content */}
        <div className="mt-8 lg:mt-10 flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between min-h-[220px] lg:min-h-0">
            <div className="relative min-h-[140px]">
              {ORIGIN_STORY.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.year}
                    aria-hidden={!isActive}
                    className={`transition-all duration-500 ease-out ${
                      isActive
                        ? "relative opacity-100 translate-y-0"
                        : "pointer-events-none absolute inset-0 opacity-0 translate-y-4"
                    }`}
                  >
                    <h3
                      className="text-xl sm:text-2xl font-semibold tracking-tight text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.headline}
                    </h3>

                    <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-white/65 max-w-md">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="relative self-end mt-6 lg:mt-0 h-[76px] sm:h-[96px] xl:h-[112px] w-full flex items-end justify-end overflow-hidden">
              {ORIGIN_STORY.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <span
                    key={item.year}
                    aria-hidden="true"
                    className={`pointer-events-none select-none absolute bottom-0 right-0 text-7xl sm:text-8xl xl:text-[112px] font-bold leading-none tracking-tight text-white/[0.06] transition-all duration-500 ease-out ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    }`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.year}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 min-h-0">
            <div className="relative h-[300px] sm:h-[380px] lg:h-full w-full overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0A0E17] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              {TIMELINE_IMAGES.map((src, idx) => (
                <img
                  key={ORIGIN_STORY[idx].year}
                  src={src}
                  alt={`${ORIGIN_STORY[idx].year} - ${ORIGIN_STORY[idx].headline}`}
                  className={`absolute inset-0 h-full w-full object-cover object-center brightness-[0.82] saturate-[0.78] contrast-[1.06] transition-all duration-700 ease-out ${
                    idx === activeIndex
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                />
              ))}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#04070E]/55 via-[#04070E]/15 to-[#04070E]/80"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
