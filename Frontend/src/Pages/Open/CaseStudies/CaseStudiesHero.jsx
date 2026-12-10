import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown } from "lucide-react";
import caseStudiesImg from "../../../Images/CaseStudies/case-studies.png";
import heroBgImg from "../../../Images/CaseStudies/hero-bg.jpeg";
import cardBgImg from "../../../Images/CaseStudies/card-img.jpg";

export default function CaseStudiesHero({ onExploreClick }) {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const personRef = useRef(null);
  const metaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
      );

      gsap.fromTo(
        personRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, delay: 0.12, ease: "power3.out" },
      );

      gsap.fromTo(
        metaRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, delay: 0.28, ease: "power3.out" },
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden rounded-b-4xl bg-[#03060B] text-white flex items-center justify-center"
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

      {/* Monumental sculpted typography behind the subject */}
      <div
        ref={titleRef}
        className="pointer-events-none select-none relative z-[1] w-full text-center -mt-20 sm:-mt-24 lg:-mt-28 px-4"
      >
        <h1
          className="text-[12vw] sm:text-[11.5vw] font-bold uppercase leading-[0.94] tracking-[-0.025em] bg-gradient-to-b from-cyan-100/60 via-cyan-100/35 to-cyan-200/15 bg-clip-text text-transparent"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          <span className="block">PROVEN</span>
          <span className="block">IN ACTION</span>
        </h1>
      </div>

      {/* Foreground cutout subject overlapping the typography */}
      <img
        ref={personRef}
        src={caseStudiesImg}
        alt="Built to perform"
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-[72%] sm:h-[82%] lg:h-[70%] w-auto max-w-none object-contain object-left-bottom grayscale brightness-[0.28] contrast-[1.15]"
      />

      {/* Seamless dark bottom vignette melting the cutout into #04070E below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#04070E] via-[#04070E]/65 to-transparent"
      />

      {/* Bottom-right supporting image card */}
      <button
        ref={metaRef}
        type="button"
        onClick={onExploreClick}
        className="group absolute bottom-10 right-6 lg:right-30 z-30 flex h-[185px] w-[290px] sm:w-[320px] flex-col justify-end overflow-hidden rounded-[20px] border border-white/15 bg-[#070C17] p-5 text-left shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-colors duration-300 hover:border-white/35 cursor-pointer"
      >
        <img
          src={cardBgImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center brightness-[0.72] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070E] via-[#04070E]/65 to-[#04070E]/20"
        />

        <div className="relative z-10 flex flex-col w-full items-left ">
          
            <h2
              className="text-sm sm:text-base font-bold uppercase leading-snug tracking-tight text-white"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              Explore Real <br/> Workflows
            </h2>
            <div className="flex flex-row items-center justify-between">
              <p className="text-xs leading-relaxed text-slate-300/85">
                Raw calls turned into verified specs.
              </p>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#04070E]">
                <ArrowDown size={15} />
              </span>
            </div>
            
        </div>
      </button>
    </section>
  );
}
