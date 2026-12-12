import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown } from "lucide-react";
import resourcesHeroImg from "../../../Images/resources/resources-hero.png";
import heroBgImg from "../../../Images/CaseStudies/hero-bg.jpeg";

export default function ResourcesHero({ onExploreClick }) {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subjectRef = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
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

  return (
    <section
      ref={heroRef}
      className="relative h-screen min-h-[640px] w-full overflow-hidden rounded-b-4xl bg-[#03060B] text-white flex items-end"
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

      {/* Architectural thin guide lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-[1]"
      >
        <div className="absolute inset-y-0 left-4 lg:left-20 w-px bg-gradient-to-b from-cyan-100/[0.09] via-cyan-100/[0.07] to-transparent" />
        <div className="absolute inset-y-0 right-4 lg:right-20 w-px bg-gradient-to-b from-cyan-100/[0.09] via-cyan-100/[0.07] to-transparent" />
        <div className="absolute inset-x-0 bottom-16 lg:bottom-[6.75rem] h-px bg-cyan-100/[0.08]" />
      </div>

      {/* Vertical side quote */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute right-[3.85rem] top-1/2 -translate-y-1/2 z-[1] text-[11px] tracking-[0.08em] text-cyan-100/45 [writing-mode:vertical-rl] rotate-180"
      >
        Playbooks for clearer discovery
      </span>

      {/* Giant SVG Watermark */}
      <div
        ref={titleRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-[34%] sm:bottom-[36%] lg:bottom-[55%] z-[1] w-full px-6 lg:px-30 overflow-hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 960 155"
          className="block w-full h-auto overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient
              id="resources-watermark-grad"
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
            fill="url(#resources-watermark-grad)"
            fontWeight="700"
            fontSize="162"
            style={{ fontFamily: "var(--font-display)" }}
          >
            RESOURCES
          </text>
        </svg>
      </div>

      {/* Right-side hero image */}
      <img
        ref={subjectRef}
        src={resourcesHeroImg}
        alt="ReqIntel Resources and Guides"
        className="pointer-events-none absolute bottom-0 right-0 z-10 h-[82%] sm:h-[88%] lg:h-[75%] w-auto max-w-none object-contain object-right-bottom brightness-[0.68] saturate-[0.78] contrast-[1.08] drop-shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#04070E] via-[#04070E]/70 to-transparent"
      />

      <div className="relative z-30 w-full px-6 lg:px-30 pt-24 pb-20 sm:pb-24 lg:pb-28">
        <div className="max-w-3xl space-y-8">
          <div className="space-y-5">
            <h1
              ref={headingRef}
              className="text-4xl sm:text-5xl lg:text-[clamp(2.25rem,3.4vw,3.75rem)] font-bold leading-[1.12] tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="block">Guides, Templates &amp;</span>
              <span className="block text-cyan-300">Discovery Playbooks</span>
            </h1>

            <p
              ref={subtextRef}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/90"
            >
              Practical IEEE 29148 checklists, elicitation guides, and review
              frameworks
              to help teams turn raw discussions into unambiguous specs
            </p>
          </div>

          <div ref={ctaRef} className="pt-2">
            <button
              type="button"
              onClick={onExploreClick}
              aria-label="Scroll to Resources content"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full text-black transition-all duration-300 hover:brightness-110 hover:translate-y-0.5 active:scale-95 cursor-pointer"
              style={{
                background:
                  "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
              }}
            >
              <ArrowDown size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-left quote */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-6 lg:left-30 bottom-6 lg:bottom-8 z-30 text-[11px] tracking-[0.08em] text-cyan-100/45"
      >
        Templates, guides &amp; IEEE 29148 checklists
      </span>
    </section>
  );
}
