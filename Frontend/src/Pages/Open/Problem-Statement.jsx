import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Solution from "./Solution";
import problemImg from "../../Images/ProblemStatement/problem.jpg";
import manualDocImg from "../../Images/ProblemStatement/manual-documentation.jpg";
import scatteredImg from "../../Images/ProblemStatement/scattered-conversations.jpg";
import hiddenAmbiguityImg from "../../Images/ProblemStatement/hidden-ambiguity.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function ProblemStatement({ className }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const gridRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const card4Ref = useRef(null);
  const marqueeWrapperRef = useRef(null);
  const marqueeTrackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading smooth scroll-scrubbed rise
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 92%",
            end: "top 45%",
            scrub: 1.2,
            refreshPriority: 9,
          },
        },
      );

      // Scroll-scrubbed directional 4-card bento convergence (visibly locks into place as you scroll)
      const entryTl = gsap.timeline({
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 92%",
          end: "top 22%",
          scrub: 1.5,
          refreshPriority: 9,
        },
      });

      entryTl
        .fromTo(
          card1Ref.current,
          { x: -140, y: 40, opacity: 0, scale: 0.9 },
          { x: 0, y: 0, opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
          0,
        )
        .fromTo(
          card2Ref.current,
          { y: -90, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
          0.08,
        )
        .fromTo(
          card3Ref.current,
          { y: 110, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
          0.14,
        )
        .fromTo(
          card4Ref.current,
          { x: 140, y: 40, opacity: 0, scale: 0.9 },
          { x: 0, y: 0, opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
          0.06,
        );

      gsap.set(marqueeTrackRef.current, { x: () => window.innerWidth * 0.95 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "bottom bottom",
          end: () =>
            `+=${Math.max(
              1800,
              Math.round((marqueeTrackRef.current?.scrollWidth || 4000) * 0.5),
            )}`,
          pin: true,
          scrub: 1,
          refreshPriority: 8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Sweep the Solution marquee smoothly from right to left at the bottom while Problem Statement stays still
      tl.to(marqueeTrackRef.current, {
        x: () =>
          -(
            (marqueeTrackRef.current?.scrollWidth || 4000) -
            window.innerWidth * 0.92
          ),
        duration: 2.4,
        ease: "none",
      });

      // Brief beat on REQINTEL! before unpinning into JoinUs
      tl.to({}, { duration: 0.3 });
    }, sectionRef);

    // Refresh in page order (not creation order) so pin spacing stacks correctly
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative ${className || ""} -mt-px z-10 flex min-h-[115vh] w-full flex-col justify-between gap-12 sm:gap-16 overflow-hidden bg-[#04070E] pt-20 sm:pt-24 pb-6 text-white`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 40% 34% at 0% 0%, #0D1D30 0%, #0D1D30 16%, rgba(13,29,48,0.5) 45%, transparent 100%), radial-gradient(ellipse 40% 34% at 100% 0%, #0D1D30 0%, #0D1D30 16%, rgba(13,29,48,0.5) 45%, transparent 100%)",
          }}
        />
        <div className="absolute top-[30%] right-[10%] h-[340px] w-[38%] rounded-full bg-cyan-500/12 blur-[140px]" />
        <div className="absolute bottom-[22%] left-[8%] h-[280px] w-[34%] rounded-full bg-cyan-900/18 blur-[130px]" />
      </div>

      <div className="relative z-10 w-full px-6 lg:px-30">
        <h2
          ref={headingRef}
          className="text-3xl sm:text-4xl xl:text-5xl font-bold uppercase text-center leading-[1.15] tracking-tight text-white"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          Software Doesn&apos;t Fail <br /> In{" "}
          <span className="text-cyan-300 drop-shadow-[0_0_24px_rgba(34,211,238,0.35)]">
            Code.
          </span>{" "}
          It Fails In <br />
          <span className="text-cyan-300 drop-shadow-[0_0_24px_rgba(34,211,238,0.35)]">
            Requirements.
          </span>
        </h2>

        <div
          ref={gridRef}
          className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-[1fr_1.55fr_1fr] gap-4 lg:gap-5 lg:h-[460px] xl:h-[500px]"
        >
          <article
            ref={card1Ref}
            className="group relative flex min-h-[400px] lg:min-h-0 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#060B14] p-6 xl:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.65)] will-change-transform"
          >
            <img
              src={hiddenAmbiguityImg}
              alt="Hidden Ambiguity"
              className="absolute inset-0 h-full w-full object-cover object-[50%_18%] opacity-75 saturate-[0.55] contrast-[1.08] brightness-[0.82] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050912]/65 via-[#050912]/35 to-[#050912]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050912] via-[#050912]/80 via-40% to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300/90">
                Interpretation Gap
              </span>
              <span
                className="text-xs font-semibold text-white/40"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                01
              </span>
            </div>

            <div className="relative z-10 mt-auto">
              <div className="mb-4 flex flex-wrap gap-1.5">
                {['"Make it fast"', '"Keep it secure"', '"User-friendly"'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-cyan-100/90 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>

              <h3 className="text-2xl xl:text-[26px] font-bold leading-[1.15] tracking-tight text-white">
                Hidden Ambiguity
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300/90">
                Vague wishes leave engineers guessing what to build, turning one
                unclear sentence into conflicting assumptions across design,
                backend, and QA.
              </p>
            </div>
          </article>

          <div className="grid grid-rows-2 gap-4 lg:gap-5">
            <article
              ref={card2Ref}
              className="group relative flex min-h-[210px] lg:min-h-0 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#060B14] p-6 xl:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.65)] will-change-transform"
            >
              <img
                src={manualDocImg}
                alt="Manual Documentation Drag"
                className="absolute inset-y-0 right-0 h-full w-[62%] object-cover object-[70%_center] opacity-80 saturate-[0.45] contrast-[1.08] brightness-[0.8] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060B14] via-[#060B14] via-44% to-[#060B14]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B14]/75 via-transparent to-[#060B14]/45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300/90">
                  Time Drain
                </span>
                <span
                  className="text-xs font-semibold text-white/45"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  02
                </span>
              </div>

              <div className="relative z-10 max-w-[64%]">
                <h3 className="text-xl xl:text-[23px] font-bold leading-[1.18] tracking-tight text-white">
                  Manual Documentation Drag
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300/90">
                  Days lost transcribing notes and chasing stakeholders for
                  clarifications.
                </p>
              </div>
            </article>

            <article
              ref={card3Ref}
              className="group relative flex min-h-[210px] lg:min-h-0 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#060B14] p-6 xl:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.65)] will-change-transform"
            >
              <img
                src={scatteredImg}
                alt="Scattered Conversations"
                className="absolute inset-y-0 left-0 h-full w-[62%] object-cover object-center opacity-75 saturate-[0.45] contrast-[1.08] brightness-[0.78] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#060B14] via-[#060B14] via-44% to-[#060B14]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B14]/75 via-transparent to-[#060B14]/45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span
                  className="text-xs font-semibold text-white/45"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  03
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300/90">
                  Context Loss
                </span>
              </div>

              <div className="relative z-10 ml-auto max-w-[64%] text-right">
                <h3 className="text-xl xl:text-[23px] font-bold leading-[1.18] tracking-tight text-white">
                  Scattered Conversations
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300/90">
                  Decisions get buried across long calls, voice recordings, and
                  raw docs.
                </p>
              </div>
            </article>
          </div>

          <article
            ref={card4Ref}
            className="group relative flex min-h-[400px] lg:min-h-0 flex-col justify-between overflow-hidden rounded-[26px] border border-cyan-300/30 bg-[#050D18] p-6 xl:p-7 shadow-[0_24px_65px_rgba(0,0,0,0.7),0_0_45px_rgba(34,211,238,0.14)] will-change-transform"
          >
            <img
              src={problemImg}
              alt="Costly Late Rework"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-25 saturate-[0.35] contrast-[1.15] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.28)_0%,rgba(6,24,40,0.75)_48%,rgba(4,9,18,0.96)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/90 to-transparent"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Delivery Risk
                </span>
                <span
                  className="text-xs font-semibold text-cyan-200/55"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  04
                </span>
              </div>

              <h3 className="mt-4 text-2xl xl:text-[26px] font-bold leading-[1.15] tracking-tight text-white">
                Costly Late
                <br />
                Rework
              </h3>

              <div
                className="mt-5 bg-gradient-to-b from-white via-cyan-100 to-cyan-400 bg-clip-text text-5xl xl:text-[62px] font-bold leading-none tracking-tight text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.28)]"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                37%
              </div>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-cyan-200/75">
                of project failures
              </p>

              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-300/90">
                37% of project failures stem from poor requirements (PMI),
                costing up to 100× more to fix in production.
              </p>
            </div>

            <div className="relative z-10 mt-6 flex items-end justify-between border-t border-white/10 pt-4">
              <div>
                <div
                  className="text-2xl xl:text-3xl font-bold leading-none text-cyan-300"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  100×
                </div>
                <p className="mt-1.5 text-[10px] font-semibold uppercase leading-snug tracking-[0.12em] text-slate-400">
                  Up to cost to fix in production
                </p>
              </div>
             
            </div>
          </article>
        </div>
      </div>

      <Solution wrapperRef={marqueeWrapperRef} trackRef={marqueeTrackRef} />
    </section>
  );
}
