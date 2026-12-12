import React, { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import developerImg from "../../../Images/About/developer.png";
import { DEVELOPER } from "./aboutData";

export default function AboutDeveloper() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="about-reveal w-full px-6 lg:px-30 py-12 sm:py-14 text-white overflow-hidden">
      <div className="lg:h-[calc(100vh-4rem)] lg:min-h-[620px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left: Portrait Card with Hover Details */}
        <div className="lg:col-span-5 flex items-stretch">
          <div
            onClick={() => setRevealed((prev) => !prev)}
            className="group relative w-full h-[520px] sm:h-[580px] lg:h-full overflow-hidden rounded-[26px] bg-[#04070E] cursor-pointer"
          >
            <img
              src={developerImg}
              alt={DEVELOPER.name}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                revealed
                  ? "scale-[1.04] brightness-[0.3] blur-[2px]"
                  : "brightness-[0.9] contrast-[1.04] group-hover:scale-[1.04] group-hover:brightness-[0.3] group-hover:blur-[2px]"
              }`}
            />

            {/* Natural dark edge blend */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070E] via-[#04070E]/30 to-[#04070E]/20"
            />

            {/* Deeper dark backdrop on hover */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-[#04070E]/65 transition-opacity duration-500 ${
                revealed ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            />

            {/* Hover-revealed details */}
            <div
              className={`absolute inset-0 z-20 p-7 sm:p-9 flex flex-col justify-between transition-all duration-500 ease-out ${
                revealed
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300">
                  {DEVELOPER.role}
                </span>
               
              </div>

              <div>
                <h3
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {DEVELOPER.name}
                </h3>

                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
                  {DEVELOPER.bio}
                </p>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <a
                      href={DEVELOPER.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="text-lg text-slate-300 transition-colors duration-200 hover:text-cyan-300"
                    >
                      <FaGithub />
                    </a>
                    <a
                      href={DEVELOPER.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="text-lg text-slate-300 transition-colors duration-200 hover:text-cyan-300"
                    >
                      <FaLinkedin />
                    </a>
                    <a
                      href={DEVELOPER.socials.x}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="X"
                      className="text-lg text-slate-300 transition-colors duration-200 hover:text-cyan-300"
                    >
                      <FaXTwitter />
                    </a>
                  </div>

                  <a
                    href={`mailto:${DEVELOPER.email}`}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300 transition-colors duration-200 hover:text-cyan-300"
                  >
                    <Mail size={15} />
                    <span>{DEVELOPER.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Heading + Giant Watermark */}
        <div className="lg:col-span-7 flex flex-col justify-start gap-6 lg:gap-20 items-start lg:items-end text-left lg:text-right py-2 lg:py-4">
          <h3
            className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-[1.15] tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Behind The <span className="text-cyan-300">Build</span>
          </h3>

          <h2
            className="select-none text-[clamp(3.25rem,8vw,8.25rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] bg-gradient-to-b from-cyan-100/25 via-cyan-100/12 to-cyan-200/[0.03] bg-clip-text text-transparent"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block">Meet</span>
            <span className="block">The</span>
            <span className="block">Developer</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
