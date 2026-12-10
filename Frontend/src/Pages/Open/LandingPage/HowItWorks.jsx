import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import captureConversationsImg from "../../../Images/HowItWorks/capture-converstions.jpg";
import insightsImg from "../../../Images/HowItWorks/insights.jpg";
import hiddenGapsImg from "../../../Images/HowItWorks/hidden-gaps.jpg";
import clientReviewImg from "../../../Images/HowItWorks/client-review.jpg";
import demoVideo from "../../../Images/HowItWorks/video.mp4";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: "01",
    title: "Capture Conversations",
    description:
      "Start a live AI meeting or upload recorded calls, voice notes, and raw documents into one workspace.",
    image: captureConversationsImg,
    offsetClass: "lg:mt-0",
  },
  {
    number: "02",
    title: "AI Extracts FR & NFR",
    description:
      "Sensitive data is masked while ReqIntel turns raw discussion into structured Functional and Non-Functional requirements.",
    image: insightsImg,
    offsetClass: "lg:mt-14",
  },
  {
    number: "03",
    title: "Clarify Hidden Gaps",
    description:
      "Vague wishes like 'fast' or 'secure' are flagged automatically with targeted clarification questions.",
    image: hiddenGapsImg,
    offsetClass: "lg:mt-28",
  },
  {
    number: "04",
    title: "Review & Sign Off",
    description:
      "Stakeholders refine, version, and approve every requirement upfront - locking a clean spec for engineering.",
    image: clientReviewImg,
    offsetClass: "lg:mt-42",
  },
];

export default function HowItWorks({ className }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);
  const videoWrapRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 86%",
            toggleActions: "play none none reverse",
            refreshPriority: 6.5,
          },
        },
      );

      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            toggleActions: "play none none reverse",
            refreshPriority: 6.5,
          },
        },
      );

      if (videoWrapRef.current) {
        gsap.fromTo(
          videoWrapRef.current,
          { scale: 0.76 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: videoWrapRef.current,
              start: "top 92%",
              end: "center center",
              scrub: 1,
              refreshPriority: 6.5,
            },
          },
        );
      }
    }, sectionRef);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    // Play muted when visible, pause when scrolled away
    const videoEl = videoRef.current;
    let observer;
    if (videoEl) {
      videoEl.muted = true;
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (videoEl.paused) videoEl.play().catch(() => {});
          } else if (!videoEl.paused) {
            videoEl.pause();
          }
        },
        { rootMargin: "150px 0px", threshold: 0.05 },
      );
      observer.observe(videoEl);
    }

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative ${className || ""} z-10 w-full overflow-hidden bg-[#04070E] py-20 sm:py-24 text-white`}
    >
      <div className="relative z-10 w-full px-6 lg:px-30">
        <div ref={headerRef} className="mb-12 lg:mb-14 text-center">
          <h2
            className="text-3xl sm:text-4xl xl:text-5xl font-bold uppercase leading-[1.15] tracking-tight text-white"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Four Steps To{" "}
            <span className="text-cyan-300">
              Clear Specs
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-14 xl:gap-x-6 items-start pt-10 xl:pt-14">
          {STEPS.map((step, idx) => (
            <div
              key={step.number}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className={`group relative ${step.offsetClass}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-9 right-4 xl:-top-20 z-0 text-7xl xl:text-9xl font-bold leading-none tracking-tight text-cyan-100/50 transition-colors duration-300 group-hover:text-cyan-300/25"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {step.number}
              </span>

              <article className="relative z-10 flex min-h-[260px] xl:min-h-[290px] flex-col justify-end overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070C17] p-6 xl:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-[border-color,box-shadow] duration-300 group-hover:border-white/20 group-hover:shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
                <img
                  src={step.image}
                  alt={step.title}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70 brightness-[0.85] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050912] via-[#050912]/80 via-45% to-[#050912]/20"
                />
                <div className="relative z-10">
                  <h3 className="text-lg xl:text-[19px] font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs xl:text-[13px] leading-relaxed text-slate-300/90">
                    {step.description}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div
          ref={videoWrapRef}
          className="mt-16 lg:mt-20 w-full origin-center overflow-hidden rounded-[24px] border border-white/10 bg-[#070C17] shadow-[0_24px_65px_rgba(0,0,0,0.75)] will-change-transform"
        >
          <div className="relative aspect-video w-full">
            <video
              ref={videoRef}
              src={demoVideo}
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover transform-gpu"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
