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
      "Upload recorded discovery calls, voice memos, and raw specification documents into one shared workspace - no more digging across scattered emails and folders.",
    image: captureConversationsImg,
  },
  {
    number: "02",
    title: "AI Extracts FR & NFR",
    description:
      "Sensitive client data is masked on your server while ReqIntel automatically turns raw discussion into structured Functional and Non-Functional requirements.",
    image: insightsImg,
  },
  {
    number: "03",
    title: "Clarify Hidden Gaps",
    description:
      "Vague wishes like 'make it fast' or 'keep it secure' are flagged automatically with targeted clarification questions so analysts and clients resolve ambiguity together.",
    image: hiddenGapsImg,
  },
  {
    number: "04",
    title: "Review & Sign Off",
    description:
      "Stakeholders review, refine, version, and approve every requirement upfront - locking a clean, signed-off specification before engineering writes a single line of code.",
    image: clientReviewImg,
  },
];

export default function HowItWorks({ className }) {
  const sectionRef = useRef(null);
  const videoWrapRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (videoWrapRef.current) {
        gsap.fromTo(
          videoWrapRef.current,
          { scale: 0.82 },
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
      className={`relative ${className || ""} z-10 w-full overflow-x-clip bg-[#04070E] py-12 sm:py-14 text-white`}
    >
      <div className="relative z-10 w-full px-6 lg:px-30">
        <div className="mb-8 lg:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 text-left">
          <div className="flex flex-col gap-3">
            <h3 className="text-xs text-white/60">How it works</h3>
            <h2
              className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-[1.15] tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Four Steps To <br />
              <span className="text-cyan-300">Clear Specs</span>
            </h2>
          </div>

          <p
            className="text-xs sm:text-sm font-semibold  tracking-[0.24em] text-slate-300/90"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Our Process
          </p>
        </div>

        <div className="relative flex flex-col gap-12 lg:gap-16 pb-12">
          {STEPS.map((step, idx) => (
            <article
              key={step.number}
              className="sticky grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch bg-[#04070E]"
              style={{
                top: "88px",
                zIndex: idx + 1,
              }}
            >
              <div className="lg:col-span-6">
                <div className="relative h-[280px] sm:h-[360px] lg:h-[calc(100vh-7.5rem)] lg:min-h-[540px] w-full overflow-hidden rounded-2xl bg-[#070C17] shadow-[0_-10px_30px_rgba(0,0,0,0.45)]">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover object-center brightness-[0.88] contrast-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#04070E]/65 via-transparent to-[#04070E]/90"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070E] via-[#04070E]/80 via-32% to-transparent"
                  />
                </div>
              </div>

              <div className="relative overflow-hidden lg:col-span-6 bg-[#04070E] border-t border-white/15 pt-4 pb-8">
                <h3
                  className="relative z-10 text-2xl sm:text-3xl xl:text-[32px] font-bold leading-[1.18] tracking-tight text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step.title}
                </h3>

                <p
                  className="relative z-10 mt-4 text-sm sm:text-base leading-relaxed text-slate-400 max-w-lg"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {step.description}
                </p>

                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-4 right-0 z-0 text-[120px] sm:text-[150px] lg:text-[190px] xl:text-[220px] font-bold leading-none tracking-tighter bg-gradient-to-b from-cyan-100/[0.16] via-cyan-100/[0.08] to-cyan-200/[0.02] bg-clip-text text-transparent"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step.number}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div
          ref={videoWrapRef}
          className="mt-20 lg:mt-24 w-full origin-center overflow-hidden rounded-[24px] border border-white/10 bg-[#070C17] shadow-[0_24px_65px_rgba(0,0,0,0.75)] will-change-transform"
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
