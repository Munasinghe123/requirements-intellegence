import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function AboutHero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-reveal",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
        },
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[72vh] w-full overflow-hidden rounded-b-4xl bg-[#03060B] text-white flex items-end pt-36 pb-20 sm:pb-24"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 65% at 80% 25%, #072F3D 0%, #041922 42%, #02080E 75%, #000000 100%)",
      }}
    >
      <div className="relative z-10 w-full px-6 lg:px-30">
        <p className="about-hero-reveal text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300/85">
          About ReqIntel
        </p>

        <h1
          className="about-hero-reveal mt-5 max-w-4xl text-4xl sm:text-5xl xl:text-6xl font-bold uppercase leading-[1.08] tracking-tight text-white"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          Built To Close The Gap Between{" "}
          <span className="text-cyan-300">Calls And Code.</span>
        </h1>

        <div className="about-hero-reveal mt-6 h-0.5 w-28 bg-cyan-300/65" />

        <p className="about-hero-reveal mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300/90">
          ReqIntel exists for one simple reason: engineering teams shouldn&apos;t
          have to guess what stakeholders meant three meetings ago.
        </p>
      </div>
    </section>
  );
}
