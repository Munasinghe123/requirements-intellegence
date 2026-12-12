import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import missionVisionImg from "../../../Images/About/mission-vision.jpeg";
import magnifyLensImg from "../../../Images/About/magnify-lens.png";
import questionMarkImg from "../../../Images/About/questionmark.png";
import { MISSION, VISION } from "./aboutData";

gsap.registerPlugin(ScrollTrigger);


const CARDS = [
  {
    ...MISSION,
    watermark: magnifyLensImg,
    watermarkClass:
      "pointer-events-none select-none absolute -right-0.25 top-1/2 -translate-y-1/2 h-[82%] w-auto object-contain opacity-[0.07] grayscale contrast-125 transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:opacity-30 group-hover:scale-[1.04]",
  },
  {
    ...VISION,
    watermark: questionMarkImg,
    watermarkClass:
      "pointer-events-none select-none absolute right-0.5 top-1/2 -translate-y-1/2 h-[78%] w-auto object-contain opacity-[0.07] grayscale contrast-125 transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:opacity-30 group-hover:scale-[1.04]",
  },
];

export default function AboutMissionVision() {
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!imageWrapRef.current || !imageRef.current) return;

      gsap.fromTo(
        imageRef.current,
        { scale: 1 },
        {
          scale: 1.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: "top 85%",
            end: "top 20%",
            scrub: 1.2,
          },
        },
      );
    }, imageWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-reveal w-full px-6 lg:px-30 py-12 sm:py-14 text-white">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
        <div className="flex flex-col gap-4">      
          <h3 className="text-xs text-white/60">Our vision & mission</h3>
         
          <h2
            className="text-3xl sm:text-4xl xl:text-5xl font-bold text-left leading-[1.15] tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Driven By <span className="text-cyan-300">Clarity</span>
            <br />
            Built For <span className="text-cyan-300">Alignment</span>
          </h2>
        </div>
       
        <p
          className="max-w-md text-sm sm:text-base leading-relaxed text-slate-300/90"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Eliminating ambiguity before engineering begins - building a future
          where every software sprint starts with verified clarity
        </p>
      </div>

      <div className="mt-12 lg:mt-14 lg:h-[calc(100vh-4rem)] lg:min-h-[640px] grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-4 items-stretch">
        <div
          ref={imageWrapRef}
          className="relative lg:col-span-6 min-h-[320px] sm:min-h-[380px] lg:min-h-0 overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0A0E17] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        >
          <img
            ref={imageRef}
            src={missionVisionImg}
            alt="ReqIntel Mission and Vision"
            className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.82] saturate-[0.75] contrast-[1.06] will-change-transform"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#04070E]/60 via-[#04070E]/20 to-[#04070E]/85"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-3.5 lg:gap-4 min-h-0">
          {CARDS.map(({ label, headline, description, watermark, watermarkClass }) => (
            <article
              key={label}
              className="group relative flex-1 min-h-[240px] lg:min-h-0 overflow-hidden rounded-[22px] border border-white/[0.09] bg-gradient-to-br from-[#0F1420] via-[#0A0E17] to-[#060910] p-7 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.10)] transition-all duration-500 hover:border-cyan-300/30 hover:shadow-[0_24px_60px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.16)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_65%_at_90%_50%,rgba(34,211,238,0.11),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              {watermark && (
                <img
                  src={watermark}
                  alt=""
                  aria-hidden="true"
                  className={watermarkClass}
                />
              )}

              <div className="relative z-10">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/75 transition-colors duration-300 group-hover:text-white">
                  {label}
                </span>
              </div>

              <div className="relative z-10 mt-6">
                <h3
                  className="text-2xl sm:text-[28px] xl:text-[30px] font-bold leading-snug tracking-tight bg-gradient-to-b from-white to-white/80 bg-clip-text text-transparent"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {headline}
                </h3>

                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300/90 max-w-md">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
