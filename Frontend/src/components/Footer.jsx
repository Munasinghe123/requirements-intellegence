import React from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import StarBackground from "./StartBackGround";

function Footer() {
  return (
    <footer className="relative w-full overflow-hidden rounded-t-4xl border-t border-white/15 bg-[#05050f] text-white">
      <StarBackground starCount={2500} shootingStars={2} />

      {/* Top Navigation & Contact Row */}
      <div className="relative z-10 w-full px-8 sm:px-14 lg:px-24 pt-8 sm:pt-10 pb-2 flex flex-col sm:flex-row items-start justify-between gap-6">
        {/* Left: Horizontal Links */}
        <nav className="flex flex-wrap items-center gap-8 text-sm sm:text-base font-medium">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full px-6 py-2 text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(34,211,238,0.55)] active:scale-95 cursor-pointer w-fit"
            style={{
              background:
                "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
            }}
          >
            <ArrowUp size={16} strokeWidth={2.5} />
            <span>Home</span>
          </Link>
          <span className="text-white/90 hover:text-cyan-300 transition-colors cursor-pointer w-fit">
            About
          </span>
          <span className="text-white/90 hover:text-cyan-300 transition-colors cursor-pointer w-fit">
            Contact
          </span>
          <span className="text-white/90 hover:text-cyan-300 transition-colors cursor-pointer w-fit">
            Features
          </span>
          <span className="text-white/90 hover:text-cyan-300 transition-colors cursor-pointer w-fit">
            Examples
          </span>
        </nav>

        {/* Right: Socials & Details */}
        <div className="flex flex-col sm:items-end gap-3">
          <div className="flex items-center gap-5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-xl text-white/90 hover:text-cyan-300 hover:scale-110 transition-all"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-xl text-white/90 hover:text-cyan-300 hover:scale-110 transition-all"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="text-xl text-white/90 hover:text-cyan-300 hover:scale-110 transition-all"
            >
              <FaXTwitter />
            </a>
          </div>

          <div className="space-y-1 text-xs sm:text-sm sm:text-right text-white/60">
            <p className="text-white/80">munasinghe_j@yahoo.com</p>
            <p className="text-white/60">0726221723</p>
            <p className="text-white/45">Sri Lanka</p>
          </div>
        </div>
      </div>

      {/* Background asymmetric cyan glow behind wordmark (unclipped upward into sky) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        <div className="absolute -bottom-24 -right-12 h-[260px] w-[65%] rounded-full bg-cyan-300/10 blur-[110px]" />
        <div className="absolute -bottom-28 left-[18%] h-[210px] w-[45%] rounded-full bg-cyan-300/20 blur-[110px]" />
        <div className="absolute -bottom-24 -left-10 h-[180px] w-[35%] rounded-full bg-cyan-300/30 blur-[100px]" />
      </div>

      {/* Bottom Monumental Brand Wordmark */}
      <div className="relative z-[2] w-full pt-2 pb-10 select-none pointer-events-none text-center">
        <span
          className="block w-full text-[12.5vw] font-bold leading-[0.82] tracking-[-0.03em] translate-y-[12%] bg-gradient-to-tr from-white/10 via-cyan-200/35 to-cyan-100/80 bg-clip-text text-transparent"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          ReqIntel
        </span>
      </div>

      {/* Uneven Atmospheric Cyan Fog Layered Over the Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
      >
        <div className="absolute -bottom-20 -right-10 h-[210px] w-[52%] rounded-full bg-cyan-900/60 blur-[85px]" />
        <div className="absolute bottom-2 right-[14%] h-[155px] w-[36%] rounded-full bg-cyan-800/45 blur-[80px]" />
        <div className="absolute -bottom-16 left-[28%] h-[150px] w-[38%] rounded-full bg-teal-950/65 blur-[90px]" />
        <div className="absolute -bottom-24 -left-6 h-[150px] w-[34%] rounded-full bg-cyan-950/70 blur-[90px]" />
      </div>
    </footer>
  );
}

export default Footer;
