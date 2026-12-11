import React from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const FOOTER_LINKS = [
  
  { label: "Case Studies", to: "/case-studies" },
  {label:"Resources", to:"/resources"},
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#05050f] text-white">
      <div className="relative z-10 w-full px-6 lg:px-30 pt-8 sm:pt-10 pb-2 flex flex-col sm:flex-row items-start justify-between gap-6">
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
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-white/90 hover:text-cyan-300 transition-colors cursor-pointer w-fit"
            >
              {item.label}
            </Link>
          ))}
        </nav>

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
      <div className="relative z-[2] w-full px-6 lg:px-30 pt-4 pb-10 select-none pointer-events-none overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 960 155"
          className="block w-full h-auto overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient
              id="footer-reqintel-grad"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#CFFAFE" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#CFFAFE" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#A5F3FC" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="142"
            textLength="960"
            lengthAdjust="spacing"
            fill="url(#footer-reqintel-grad)"
            fontWeight="700"
            fontSize="188"
            style={{ fontFamily: "var(--font-display)" }}
          >
            REQINTEL
          </text>
        </svg>
      </div>

     
    </footer>
  );
}

export default Footer;
