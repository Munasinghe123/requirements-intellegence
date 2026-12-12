import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "lucide-react";
import faqImg from "../../../Images/Faq/faq.jpg";

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    id: "01",
    question: "How does ReqIntel keep confidential client calls private?",
    answer:
      "ReqIntel uses a two-layer privacy architecture. Lightweight and sensitive processing runs locally on your own server via a self-hosted mini LLM, while confidential client names, budgets, and IP are encrypted and masked before any commercial LLM handles deeper reasoning.",
  },
  {
    id: "02",
    question: "What inputs can I upload to ReqIntel?",
    answer:
      "You can upload recorded calls, voice memos, and raw specification documents into the same project workspace.",
  },
  {
    id: "03",
    question: "How is this different from a regular transcription tool?",
    answer:
      "Generic transcription tools stop at transcripts and bullet summaries. ReqIntel extracts categorized Functional and Non-Functional requirements, flags hidden ambiguities, generates clarification questions, and guides stakeholders through versioned sign-off.",
  },
  {
    id: "04",
    question: "What happens when a client gives vague requirements?",
    answer:
      "Ambiguity detection automatically catches unclear phrases like 'make it fast', 'keep it secure', or 'user-friendly' and produces targeted clarification questions so your team resolves gaps before writing code.",
  },
  {
    id: "05",
    question: "Can clients review and approve requirements directly?",
    answer:
      "Yes. Clients and product owners get an interactive review stage to refine individual requirements, answer clarification questions, track versions, and lock final approval in one place.",
  },
  {
    id: "06",
    question: "Can I try ReqIntel before creating an account?",
    answer:
      "Yes - click 'Try as Guest' to jump straight into a live workspace and test the extraction and review flow with zero setup.",
  },
];

export default function FAQ({ className }) {
  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
            refreshPriority: 6.2,
          },
        },
      );

      gsap.fromTo(
        listRef.current,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            toggleActions: "play none none reverse",
            refreshPriority: 6.2,
          },
        },
      );
    }, sectionRef);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      ref={sectionRef}
      className={`relative ${className || ""} z-10 w-full overflow-hidden bg-[#04070E] py-12 sm:py-14 text-white`}
    >
      <div className="relative z-10 w-full px-6 lg:px-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          <div
            ref={leftRef}
            className="relative lg:col-span-5 flex flex-col justify-start min-h-[280px] pt-2"
          >
            <img
              src={faqImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center grayscale opacity-20 brightness-75 contrast-110 blur-[0.5px]"
              style={{
                maskImage:
                  "radial-gradient(ellipse 75% 70% at 45% 52%, black 25%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 75% 70% at 45% 52%, black 25%, transparent 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#02080E]/70 via-[#041922]/45 to-[#04070E]/90"
              style={{
                maskImage:
                  "radial-gradient(ellipse 75% 70% at 45% 52%, black 25%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 75% 70% at 45% 52%, black 25%, transparent 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col gap-3">
              <h3 className="text-xs text-white/60">FAQ</h3>
              <h2
                className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-[1.15] tracking-tight text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Quick{" "}
                <span className="text-cyan-300">Answers</span>
              </h2>
            </div>
          </div>

          <div ref={listRef} className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div key={item.id} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-xs font-semibold tracking-widest transition-colors duration-200 ${
                          isOpen
                            ? "text-cyan-300"
                            : "text-white/35 group-hover:text-white/60"
                        }`}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {item.id}
                      </span>
                      <span className="text-base sm:text-lg font-semibold leading-snug text-white transition-colors duration-200 group-hover:text-cyan-100">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`mt-1 shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "text-white rotate-45"
                          : "text-white/55 group-hover:text-white"
                      }`}
                    >
                      <Plus size={18} strokeWidth={2} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3.5 pl-9 pr-10 text-sm leading-relaxed text-slate-400">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
