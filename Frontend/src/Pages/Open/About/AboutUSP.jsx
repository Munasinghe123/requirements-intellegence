import React from "react";
import { USP_ITEMS } from "./aboutData";

export default function AboutUSP() {
  return (
    <section className="about-reveal w-full px-6 lg:px-30 py-12 sm:py-14">
      <div className="mb-12 lg:mb-14 max-w-2xl flex flex-col gap-3">
        <h3 className="text-xs text-white/60">What sets us apart</h3>
        <h2
          className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-[1.15] tracking-tight text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Built Different From{" "}
          <span className="text-cyan-300">Note-Takers</span>
        </h2>
      </div>

      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {USP_ITEMS.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-6 sm:py-7 items-start"
          >
            <div className="lg:col-span-2 flex items-center gap-3">
              <span
                className="text-xs font-semibold tracking-widest text-white/40"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.id}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                {item.tag}
              </span>
            </div>

            <h3
              className="lg:col-span-4 text-base sm:text-lg font-bold leading-snug tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {item.title}
            </h3>

            <p className="lg:col-span-6 text-sm leading-relaxed text-slate-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
