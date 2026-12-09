import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lock, Server, ShieldCheck, ArrowRight } from "lucide-react";
import liveCaptureImg from "../../Images/Features/live-capture.jpg";
import multiSourceImg from "../../Images/Features/multi-source.jpg";
import extractionEngineImg from "../../Images/Features/extraction-engine.jpg";
import ambiguityAiImg from "../../Images/Features/ambiguity-ai.jpeg";
import clientSignoffImg from "../../Images/Features/client-signoff.jpg";
import workspaceImg from "../../Images/Features/workspace.jpg";
import securityImg from "../../Images/Features/security.jpeg";
import serverLlmImg from "../../Images/Features/server-llm.jpg";
import commercialLlmImg from "../../Images/Features/comercial-llm.jpeg";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    id: "01",
    shortTitle: "Live Capture",
    title: "Live AI Meeting Capture",
    solves: "Scattered Conversations",
    benefit:
      "Capture every stakeholder decision in real time as calls happen - zero frantic note-taking and zero forgotten side agreements.",
    image: liveCaptureImg,
    objectPosition: "50% 35%",
    grade: "brightness-[0.9] saturate-[0.95] contrast-[1.04]",
  },
  {
    id: "02",
    shortTitle: "Multi-Source",
    title: "Multi-Source Ingestion",
    solves: "Scattered Conversations",
    benefit:
      "Bring recorded calls, voice memos, and raw specification docs into one unified pipeline instead of digging across five tools.",
    image: multiSourceImg,
    objectPosition: "55% 42%",
    grade: "brightness-[0.95] saturate-[1.05] contrast-[1.05]",
  },
  {
    id: "03",
    shortTitle: "FR / NFR Engine",
    title: "Automated FR & NFR Extraction",
    solves: "Manual Documentation Drag",
    benefit:
      "Turn hours of unstructured conversation into cleanly categorized Functional and Non-Functional requirements in seconds.",
    image: extractionEngineImg,
    objectPosition: "50% 50%",
    grade: "brightness-[0.88] saturate-[0.9] contrast-[1.04]",
  },
  {
    id: "04",
    shortTitle: "Ambiguity AI",
    title: "Ambiguity Detection",
    solves: "Hidden Ambiguity",
    benefit:
      "Automatically catches vague wishes like 'fast' or 'secure' and generates targeted clarification questions before anyone guesses.",
    image: ambiguityAiImg,
    objectPosition: "50% 42%",
    grade: "brightness-[0.84] saturate-[0.95] contrast-[1.05]",
  },
  {
    id: "05",
    shortTitle: "Client Sign-Off",
    title: "Interactive Client Review & Sign-Off",
    solves: "Costly Late Rework",
    benefit:
      "Stakeholders review, refine, and approve every single requirement upfront - locking alignment before engineering writes code.",
    image: clientSignoffImg,
    objectPosition: "58% 48%",
    grade: "brightness-[0.96] saturate-[1.05] contrast-[1.05]",
  },
  {
    id: "06",
    shortTitle: "Workspace",
    title: "Unified Workspace",
    solves: "Documentation Drag & Rework",
    benefit:
      "Keep analysts, engineers, and clients synced in one clean workspace from first discovery call to verified spec delivery.",
    image: workspaceImg,
    objectPosition: "50% 28%",
    grade: "brightness-[0.9] saturate-[0.98] contrast-[1.04]",
  },
];

const SECURITY_PILLARS = [
  {
    id: "01",
    eyebrow: "On-Premise Server",
    icon: Server,
    title: "Self-Hosted Mini LLM",
    description:
      "A fine-tuned mini model runs inside your company server to handle lightweight and sensitive tasks locally - zero data leaves your perimeter.",
    image: serverLlmImg,
    objectPosition: "35% 40%",
  },
  {
    id: "02",
    eyebrow: "Encrypted Cloud",
    icon: Lock,
    title: "Masked Commercial LLM",
    description:
      "Confidential client names, budgets, and IP are encrypted and masked on your server before commercial LLMs run heavy reasoning.",
    image: commercialLlmImg,
    objectPosition: "50% 36%",
  },
];

export default function Features({ className }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const sectionRef = useRef(null);
  const flipCardRef = useRef(null);
  const featuresTitleRef = useRef(null);
  const securityTitleRef = useRef(null);
  const flippedRef = useRef(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      gsap.set(flipCardRef.current, { rotateX: 0 });
      gsap.set(featuresTitleRef.current, { opacity: 1, y: 0 });
      gsap.set(securityTitleRef.current, { opacity: 0, y: 28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1500",
          pin: true,
          scrub: 1,
          refreshPriority: 7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nowFlipped = self.progress >= 0.48;
            if (nowFlipped !== flippedRef.current) {
              flippedRef.current = nowFlipped;
              setIsFlipped(nowFlipped);
            }
          },
        },
      });

      // Brief beat to explore the 6 expanding feature blades
      tl.to({}, { duration: 0.35 });

      // 3D Bottom-to-Top Flip (rotateX: 0 -> 180) revealing the Security stage
      tl.to(flipCardRef.current, {
        rotateX: 180,
        duration: 1.25,
        ease: "power2.inOut",
      });

      // Cross-fade monumental backdrop heading from FEATURES -> SECURITY at the flip midpoint
      tl.to(
        featuresTitleRef.current,
        {
          opacity: 0,
          y: -28,
          duration: 0.45,
          ease: "power2.in",
        },
        "<0.2",
      );

      tl.to(
        securityTitleRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        },
        "<0.35",
      );

      // Hold cleanly on the Security reveal before unpinning into Results
      tl.to({}, { duration: 0.45 });
    });

    // Refresh in page order (not creation order) so pin spacing stacks correctly
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative ${className || ""} z-10 w-full overflow-hidden bg-[#04070E] pt-12 pb-10 sm:pt-14 sm:pb-20 lg:h-screen lg:pt-8 lg:pb-8 lg:flex lg:flex-col lg:justify-center text-white`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-[22%] left-[16%] h-[340px] w-[38%] rounded-full bg-cyan-500/10 blur-[150px]" />
        <div className="absolute bottom-[14%] right-[12%] h-[300px] w-[36%] rounded-full bg-cyan-900/20 blur-[140px]" />
      </div>

      <div
        className="relative z-[1] -translate-y-3 w-full select-none pointer-events-none text-center"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 38%, rgba(0,0,0,0.45) 75%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 38%, rgba(0,0,0,0.45) 75%, transparent 100%)",
        }}
      >
        <h2
          ref={featuresTitleRef}
          className="block w-full text-[15.2vw] font-bold uppercase leading-[0.82] tracking-[-0.03em] text-cyan-100/50"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          FEATURES
        </h2>
        <h2
          ref={securityTitleRef}
          aria-hidden={!isFlipped}
          className="hidden lg:block absolute inset-0 w-full text-[15.2vw] font-bold uppercase leading-[0.82] tracking-[-0.03em] text-cyan-100/50 opacity-0"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          SECURITY
        </h2>
      </div>

      <div className="relative z-10 -mt-[4.5vw] sm:-mt-[5vw] lg:-mt-[4.2vw] w-full px-6 lg:px-30">
        <div
          className="hidden lg:block h-[min(64vh,460px)] xl:h-[min(66vh,500px)] mb-6 xl:mb-8 w-full"
          style={{ perspective: "1600px" }}
        >
          <div
            ref={flipCardRef}
            className="relative h-full w-full will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className={`absolute inset-0 flex h-full w-full gap-3.5 ${
                isFlipped ? "pointer-events-none" : "pointer-events-auto"
              }`}
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              {FEATURES.map((feature, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <article
                    key={feature.id}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative overflow-hidden rounded-[26px] border cursor-pointer transition-[flex-grow,border-color,box-shadow] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "flex-[4.6] border-white/[0.14] bg-[#050912] shadow-[0_30px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(34,211,238,0.1)]"
                        : "flex-[0.86] border-white/[0.08] bg-[#060B14] shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                    }`}
                  >
                    <img
                      src={feature.image}
                      alt=""
                      aria-hidden="true"
                      style={{ objectPosition: feature.objectPosition }}
                      className={`pointer-events-none absolute inset-0 h-full w-full object-cover blur-[6px] saturate-[0.25] transition-opacity duration-500 ${
                        isActive ? "opacity-0" : "opacity-[0.14]"
                      }`}
                    />

                    <img
                      src={feature.image}
                      alt={feature.title}
                      style={{ objectPosition: feature.objectPosition }}
                      className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${feature.grade} ${
                        isActive ? "opacity-95 scale-100" : "opacity-0 scale-110"
                      }`}
                    />

                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-[#04070E]/65 via-transparent to-[#04070E]/90 transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070E] via-[#04070E]/80 via-32% to-transparent transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060B14]/70 via-[#060B14]/60 to-[#050912]/95 transition-opacity duration-500 ${
                        isActive ? "opacity-0" : "opacity-100"
                      }`}
                    />

                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 z-[5] transition-opacity duration-500 ${
                        isActive ? "opacity-0" : "opacity-100"
                      }`}
                    >
                      <div className="absolute -bottom-12 -right-8 h-[180px] w-[140%] rounded-full bg-cyan-900/60 blur-[50px]" />
                      <div className="absolute bottom-6 -left-8 h-[135px] w-[110%] rounded-full bg-cyan-700/30 blur-[45px]" />
                      <div className="absolute -bottom-10 left-1/4 h-[140px] w-[120%] rounded-full bg-teal-950/70 blur-[55px]" />
                      <div className="absolute top-[22%] -right-6 h-[120px] w-[100%] rounded-full bg-cyan-500/16 blur-[55px]" />
                    </div>

                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-8 top-0 z-20 h-px bg-gradient-to-r from-transparent to-transparent transition-opacity duration-500 ${
                        isActive
                          ? "via-cyan-300/80 opacity-100"
                          : "via-white/25 opacity-60"
                      }`}
                    />

                    <div
                      className={`absolute inset-0 z-10 flex flex-col items-center justify-between py-6 px-2 transition-opacity duration-300 ${
                        isActive
                          ? "opacity-0 pointer-events-none"
                          : "opacity-100 delay-150"
                      }`}
                    >
                      <span
                        className="text-xs font-semibold tracking-widest text-white/40"
                        style={{ fontFamily: "Orbitron, sans-serif" }}
                      >
                        {feature.id}
                      </span>

                      <div className="flex flex-1 flex-col items-center justify-center gap-4 py-3">
                        <span className="h-5 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                        <span
                          className="[writing-mode:vertical-rl] rotate-180 text-base xl:text-lg font-bold uppercase tracking-[0.16em] text-white/75 whitespace-nowrap"
                          style={{ fontFamily: "Orbitron, sans-serif" }}
                        >
                          {feature.shortTitle}
                        </span>
                        <span className="h-5 w-px bg-gradient-to-b from-transparent via-cyan-300/35 to-transparent" />
                      </div>

                      <div className="relative h-14 w-14 xl:h-16 xl:w-16 shrink-0 overflow-hidden rounded-full border border-white/20 bg-[#04070E] shadow-[0_12px_28px_rgba(0,0,0,0.85)]">
                        <img
                          src={feature.image}
                          alt={feature.shortTitle}
                          style={{ objectPosition: feature.objectPosition }}
                          className={`h-full w-full object-cover scale-105 ${feature.grade}`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15"
                        />
                      </div>
                    </div>

                    <div
                      className={`relative z-10 flex h-full min-w-[440px] xl:min-w-[520px] flex-col justify-between p-7 xl:p-8 transition-opacity duration-300 ${
                        isActive
                          ? "opacity-100 delay-150"
                          : "opacity-0 pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.22em]">
                          <span className="text-white/50">Solves</span>
                          <span className="h-px w-4 bg-cyan-300/60" />
                          <span className="text-cyan-300">{feature.solves}</span>
                        </div>

                        <span
                          className="text-xs font-semibold tracking-widest text-white/45"
                          style={{ fontFamily: "Orbitron, sans-serif" }}
                        >
                          {feature.id}
                        </span>
                      </div>

                      <div className="mt-auto max-w-lg">
                        <h3
                          className="text-2xl xl:text-[30px] font-bold uppercase leading-[1.12] tracking-tight text-white"
                          style={{ fontFamily: "Orbitron, sans-serif" }}
                        >
                          {feature.title}
                        </h3>
                        <div className="my-3.5 h-px w-14 bg-gradient-to-r from-cyan-300/80 to-transparent" />
                        <p className="text-xs xl:text-sm leading-relaxed text-slate-300/90">
                          {feature.benefit}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div
              className={`absolute inset-0 h-full w-full overflow-hidden rounded-[26px] bg-[#050A14] shadow-[0_30px_85px_rgba(0,0,0,0.88),0_0_55px_rgba(34,211,238,0.14)] ${
                isFlipped ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
              }}
            >
              <img
                src={securityImg}
                alt="Enterprise AI Privacy and Security"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[24%_center] brightness-[0.96] saturate-[1.02] contrast-[1.04]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#040812]/88 via-[#040812]/62 via-46% to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 56% 52% at 0% 0%, rgba(4,8,18,0.92) 0%, rgba(4,8,18,0.7) 42%, transparent 100%)",
                }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-cyan-300/85 to-transparent"
              />

              <div className="relative z-10 grid h-full w-full grid-cols-12 p-8 xl:p-10">
                <div className="col-span-5 flex flex-col justify-between pr-6">
                    <h3
                      className="mt-3 text-2xl xl:text-3xl font-bold uppercase leading-[1.12] tracking-tight text-white"
                      style={{ fontFamily: "Orbitron, sans-serif" }}
                    >
                      Confidential Calls{" "}
                      <span className="text-cyan-300 drop-shadow-[0_0_22px_rgba(34,211,238,0.35)]">
                        Never Leak.
                      </span>
                    </h3>
                </div>

                <div className="col-span-7 flex items-center pl-4">
                  <div className="grid h-full max-h-[380px] xl:max-h-[415px] w-full grid-cols-2 gap-4">
                    {SECURITY_PILLARS.map((pillar) => (
                      <article
                        key={pillar.id}
                        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 bg-[#050A14] p-5 xl:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
                      >
                        <img
                          src={pillar.image}
                          alt={pillar.title}
                          style={{ objectPosition: pillar.objectPosition }}
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[0.9] saturate-[0.95] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-105"
                        />

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040812]/70 via-transparent to-[#040812]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812] via-[#040812]/90 via-44% to-transparent"
                        />

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-6 top-0 z-20 h-px bg-gradient-to-r from-transparent via-cyan-300/75 to-transparent"
                        />

                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                            {pillar.eyebrow}
                          </span>
                          <span
                            className="text-xs font-semibold text-white/50"
                            style={{ fontFamily: "Orbitron, sans-serif" }}
                          >
                            {pillar.id}
                          </span>
                        </div>

                        <div className="relative z-10 mt-auto">
                          <h4
                            className="text-base xl:text-lg font-bold uppercase leading-[1.18] tracking-tight text-white"
                            style={{ fontFamily: "Orbitron, sans-serif" }}
                          >
                            {pillar.title}
                          </h4>
                          <div className="my-2.5 h-px w-10 bg-gradient-to-r from-cyan-300/80 to-transparent" />
                          <p className="text-xs leading-relaxed text-slate-300/95">
                            {pillar.description}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:hidden">
          {FEATURES.map((feature, idx) => {
            const isActive = idx === activeIndex;

            return (
              <article
                key={feature.id}
                onClick={() => setActiveIndex(idx)}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? "border-white/15 bg-[#060C18]"
                    : "border-white/[0.08] bg-[#060B14]"
                }`}
              >
                <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/20 bg-[#04070E]">
                      <img
                        src={feature.image}
                        alt={feature.shortTitle}
                        style={{ objectPosition: feature.objectPosition }}
                        className={`h-full w-full object-cover scale-105 ${feature.grade}`}
                      />
                    </div>
                    <div>
                      <span
                        className={`block text-[10px] font-bold ${
                          isActive ? "text-cyan-300" : "text-white/40"
                        }`}
                        style={{ fontFamily: "Orbitron, sans-serif" }}
                      >
                        {feature.id}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        {feature.title}
                      </h3>
                    </div>
                  </div>

                  <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300/80">
                    {isActive ? "Active" : "View"}
                  </span>
                </div>

                {isActive && (
                  <div className="space-y-3.5 border-t border-white/[0.07] px-4 pb-5 pt-4">
                    <div className="relative overflow-hidden rounded-xl border border-white/10">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        style={{ objectPosition: feature.objectPosition }}
                        className={`aspect-[16/9] w-full object-cover ${feature.grade}`}
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em]">
                      <span className="text-white/50">Solves</span>
                      <span className="h-px w-3 bg-cyan-300/60" />
                      <span className="text-cyan-300">{feature.solves}</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                      {feature.benefit}
                    </p>
                  </div>
                )}
              </article>
            );
          })}

          <div className="relative mt-6 overflow-hidden rounded-3xl border border-cyan-300/25 bg-[#050A14]">
            <img
              src={securityImg}
              alt="Enterprise AI Privacy and Security"
              className="absolute inset-0 h-full w-full object-cover object-[24%_center] opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812]/90 via-[#040812]/65 to-[#040812]/25"
            />
            <div className="relative z-10 p-6 space-y-5">
              <div>
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  <ShieldCheck size={14} />
                  Zero-Leakage Architecture
                </span>
                <h3
                  className="mt-2.5 text-2xl font-bold uppercase leading-tight text-white"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  Confidential Calls{" "}
                  <span className="text-cyan-300">Never Leak.</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SECURITY_PILLARS.map((pillar) => (
                  <article
                    key={pillar.id}
                    className="relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#050A14] p-4"
                  >
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      style={{ objectPosition: pillar.objectPosition }}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[0.88] contrast-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812] via-[#040812]/85 via-48% to-[#040812]/30"
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                        {pillar.eyebrow}
                      </span>
                      <span
                        className="text-[11px] font-semibold text-white/50"
                        style={{ fontFamily: "Orbitron, sans-serif" }}
                      >
                        {pillar.id}
                      </span>
                    </div>
                    <div className="relative z-10 mt-auto">
                      <h4
                        className="text-sm font-bold uppercase text-white"
                        style={{ fontFamily: "Orbitron, sans-serif" }}
                      >
                        {pillar.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
