import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mic, Cpu, HelpCircle, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: "01",
    icon: Mic,
    title: "Capture Conversations",
    description:
      "Start a live AI meeting or upload recorded calls, voice notes, and raw documents into one workspace.",
    offsetClass: "lg:mt-0",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI Extracts FR & NFR",
    description:
      "Sensitive data is masked while ReqIntel turns raw discussion into structured Functional and Non-Functional requirements.",
    offsetClass: "lg:mt-14",
  },
  {
    number: "03",
    icon: HelpCircle,
    title: "Clarify Hidden Gaps",
    description:
      "Vague wishes like 'fast' or 'secure' are flagged automatically with targeted clarification questions.",
    offsetClass: "lg:mt-28",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Review & Sign Off",
    description:
      "Stakeholders refine, version, and approve every requirement upfront — locking a clean spec for engineering.",
    offsetClass: "lg:mt-42",
  },
];

export default function HowItWorks({ className }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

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
    }, sectionRef);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative ${className || ""} z-10 w-full overflow-hidden bg-[#04070E] py-5 text-white`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-[18%] left-[12%] h-[280px] w-[34%] rounded-full bg-cyan-500/[0.07] blur-[140px]" />
        <div className="absolute bottom-[12%] right-[10%] h-[260px] w-[32%] rounded-full bg-cyan-900/15 blur-[140px]" />
      </div>

      <div className="relative z-10 w-full px-6 lg:px-30">
        <div ref={headerRef} className="mb-14 lg:mb-16 text-center">
          <h2
            className="mt-3 text-3xl sm:text-4xl xl:text-5xl font-bold uppercase leading-[1.15] tracking-tight text-white"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Four Steps To{" "}
            <span className="text-cyan-300 drop-shadow-[0_0_24px_rgba(34,211,238,0.35)]">
              Clear Specs.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6 items-start">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className={`group relative flex min-h-[250px] xl:min-h-[270px] flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070C17]/95 p-6 xl:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-[border-color,box-shadow,transform] duration-300 hover:border-cyan-300/30 hover:shadow-[0_24px_60px_rgba(0,0,0,0.7),0_0_32px_rgba(34,211,238,0.08)] ${step.offsetClass}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-950/80 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.12)]">
                    <Icon size={20} strokeWidth={2} />
                  </div>

                  <span
                    className="select-none text-5xl xl:text-6xl font-bold leading-none tracking-tight text-white/[0.08] transition-colors duration-300 group-hover:text-cyan-300/[0.16]"
                    style={{ fontFamily: "Orbitron, sans-serif" }}
                  >
                    {step.number}
                  </span>
                </div>

                <div className="mt-12">
                  <h3 className="text-lg xl:text-[19px] font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs xl:text-[13px] leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
