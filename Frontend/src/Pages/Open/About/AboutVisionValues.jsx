import React from "react";
import { CORE_VALUES } from "./aboutData";

export default function AboutVisionValues() {
  return (
    <section className="about-reveal w-full px-6 lg:px-30 py-12 sm:py-14">
      <div className="mb-12 lg:mb-14 max-w-2xl flex flex-col gap-3">
        <h3 className="text-xs text-white/60">Core values</h3>
        <h2
          className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-[1.15] tracking-tight text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          What Guides <span className="text-cyan-300">Every Decision</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
        {CORE_VALUES.map((item) => (
          <article
            key={item.id}
            className="rounded-[22px] border border-white/[0.08] bg-[#070C17] p-6 sm:p-7 xl:p-8 transition-colors duration-300 hover:border-white/20"
          >
            <span
              className="text-xs font-semibold tracking-widest text-cyan-300/80"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {item.id}
            </span>
            <h3
              className="mt-4 text-lg sm:text-xl font-bold tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
