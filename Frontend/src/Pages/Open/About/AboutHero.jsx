import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown } from "lucide-react";
import aboutHeroImg from "../../../Images/About/hero-image.png";
import heroBgImg from "../../../Images/CaseStudies/hero-bg.jpeg";


export default function AboutHero({ onExploreClick }) {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subjectRef = useRef(null);
  const headingRef = useRef(null);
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
        [headingRef.current, ctaRef.current].filter(Boolean),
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
      {/* Layer 1: Subtle monochrome office backdrop with light depth-of-field */}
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

      {/* Monumental sculpted watermark behind the subject */}
      <div
        ref={titleRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-[34%] sm:bottom-[36%] lg:bottom-[50%] z-[1] w-full px-6 lg:px-30 overflow-hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 960 155"
          className="block w-full h-auto overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient
              id="about-watermark-grad"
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
            fill="url(#about-watermark-grad)"
            fontWeight="700"
            fontSize="188"
            style={{ fontFamily: "var(--font-display)" }}
          >
            ABOUT
          </text>
        </svg>
      </div>

      {/* Foreground cutout subject overlapping the typography */}
      <img
        ref={subjectRef}
        src={aboutHeroImg}
        alt="Inside ReqIntel"
        className="pointer-events-none absolute bottom-0 right-0 z-10 h-[82%] sm:h-[88%] lg:h-[60%] w-auto max-w-none object-contain object-right-bottom brightness-[0.68] saturate-[0.78] contrast-[1.08] drop-shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
      />

      {/* Seamless dark bottom vignette melting the cutout into #04070E below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#04070E] via-[#04070E]/70 to-transparent"
      />

      {/* Bottom-left hero heading */}
      <div className="relative z-30 w-full px-6 lg:px-30 pt-24 pb-12 sm:pb-16 lg:pb-14">
        <div className="max-w-3xl space-y-8">
          <h1
            ref={headingRef}
            className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.12] tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block">Who We Are &amp;</span>
            <span className="block">Why We Built</span>
            <span className="block text-cyan-300">ReqIntel</span>
          </h1>

          <div ref={ctaRef}>
            <button
              type="button"
              onClick={onExploreClick}
              aria-label="Scroll to About content"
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
    </section>
  );
}
