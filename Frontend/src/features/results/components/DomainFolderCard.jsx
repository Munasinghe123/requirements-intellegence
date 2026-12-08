import React from "react";

export default function DomainFolderCard({ domain }) {
  const metrics = [
    { label: "Ground Truth", value: domain.groundTruth },
    { label: "Correct FR", value: domain.correctFR },
    { label: "Correct NFR", value: domain.correctNFR },
    { label: "Misclassified", value: domain.misclassified },
    { label: "Omitted", value: domain.omitted },
    { label: "Omission Rate", value: domain.omissionRate },
  ];

  return (
    <div className="result-card group relative h-[min(43vh,400px)] w-full overflow-hidden rounded-[28px]  bg-[#070b14] shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-300 hover:ring-cyan-300/50 cursor-pointer">
      {/* LAYER 1 (z-0): Domain Background Image */}
      <img
        src={domain.image}
        alt={domain.title}
        className="absolute inset-0 z-0 h-full w-full object-cover object-top brightness-[0.88] saturate-[0.78] contrast-[1.04] transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-[0.65]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/55 via-black/15 to-black/75 transition-colors duration-500 group-hover:bg-black/45"
      />

      {/* LAYER 2 (z-10): Pop-Up Case Study Metrics Sheet (between BG Image & Folder Flap) */}
      <div className="absolute inset-x-4 top-3.5 bottom-[14%] z-10 flex flex-col justify-between rounded-2xl border border-white/15 bg-black/95 p-4 sm:p-5 backdrop-blur-xl shadow-[0_-14px_35px_rgba(0,0,0,0.8)] translate-y-[56%] scale-[0.95] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2.5">
          <div>
            <h4
              className="text-sm sm:text-base font-bold text-white tracking-wide"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              {domain.title}
            </h4>
          </div>
        </div>

        {/* 3x2 Case Study Metrics Grid */}
        <div className="mt-2.5 grid flex-1 grid-cols-3 gap-2">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="flex flex-col justify-center rounded-xl border border-white/15 bg-white/[0.04] px-2.5 py-2"
            >
              <span className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wider text-white/70 leading-tight">
                {m.label}
              </span>
              <span
                className="mt-1 text-base sm:text-lg font-bold leading-none text-white"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {m.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* LAYER 3 (z-20): Front Dark Folder Flap with Angled Tab */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-[30%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[66%]">
        {/* Crisp SVG Folder Silhouette */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_-10px_24px_rgba(0,0,0,0.65)]"
          viewBox="0 0 400 240"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 0,24 Q 0,0 24,0 L 152,0 Q 168,0 178,14 L 194,36 Q 204,48 222,48 L 376,48 Q 400,48 400,72 L 400,240 L 0,240 Z"
            fill="#000000"
          />
          <path
            d="M 1,24 Q 1,1 24,1 L 152,1 Q 168,1 178,15 L 194,37 Q 204,49 222,49 L 376,49 Q 399,49 399,72"
            fill="none"
            stroke="rgba(103, 232, 249, 0.25)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Folder Front Content */}
        <div className="relative z-10 flex h-full flex-row items-end justify-between gap-3 px-5 sm:px-6 pt-2 pb-4">
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-[150px] w-[52%] rounded-full bg-cyan-800/50 blur-[85px]" />

          {/* Bottom-Left: Heading & Subheading inline with ID */}
          <div className="relative z-10 min-w-0 max-w-[75%]">
            <h3 className="text-base sm:text-2xl font-bold text-white leading-tight truncate">
              {domain.title}
            </h3>
            <p className="mt-1 text-xs text-slate-400 truncate">
              {domain.subtitle}
            </p>
          </div>

          {/* Bottom-Right: Case Study Number Only (1, 2, 3, 4) */}
          <span
            className="relative z-10 shrink-0 text-2xl sm:text-3xl font-bold leading-none text-cyan-300"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            {Number(domain.id)}
          </span>
        </div>
      </div>
    </div>
  );
}
