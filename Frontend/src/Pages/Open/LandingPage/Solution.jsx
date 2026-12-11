import React from "react";

export default function Solution({ wrapperRef, trackRef }) {
  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none relative w-full z-20 overflow-hidden pt-10 pb-4 sm:pb-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent"
      />

      <div
        className="relative z-10 w-full overflow-hidden py-2"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
        }}
      >
        <div
          ref={trackRef}
          className="inline-block whitespace-nowrap will-change-transform select-none"
        >
          <h2
            className="text-[clamp(3rem,7vw,7.5rem)] font-bold capitalize leading-none tracking-[-0.03em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="bg-gradient-to-r from-white/25 via-cyan-100/75 to-white/95 bg-clip-text text-transparent">
              We understand your struggles, that&apos;s why We introduce{" "}
            </span>
            <span className="text-cyan-300">
              ReqIntel
            </span>
          </h2>
        </div>
      </div>
    </div>
  );
}
