import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DomainFolderCard from "../../features/results/components/DomainFolderCard";

import ecommerceImg from "../../Images/Results/ecommerce.jpg";
import foodDeliveryImg from "../../Images/Results/fooddelivery.jpg";
import healthcareImg from "../../Images/Results/healthcare.jpg";
import taskManagementImg from "../../Images/Results/taskmanagement.jpg";

gsap.registerPlugin(ScrollTrigger);

const LETTERS = ["R", "E", "S", "U", "L", "T", "S"];

const INTRO_SEGMENTS = [
  { text: "Validated across", highlight: false },
  { text: "4 real-world domains.", highlight: true },
  { text: "Tested on messy meetings, audio, and docs.", highlight: false },
  { text: "Let the results speak for themselves.", highlight: true },
];

const DOMAINS = [
  {
    id: "01",
    title: "Task Management",
    subtitle: "Team & Sprint Workflows",
    image: taskManagementImg,
    groundTruth: 37,
    correctFR: 29,
    correctNFR: 6,
    misclassified: 0,
    omitted: 2,
    omissionRate: "5.4%",
  },
  {
    id: "02",
    title: "E-Commerce",
    subtitle: "Retail & Checkout Systems",
    image: ecommerceImg,
    groundTruth: 33,
    correctFR: 18,
    correctNFR: 9,
    misclassified: 1,
    omitted: 2,
    omissionRate: "6.1%",
  },
  {
    id: "03",
    title: "Healthcare",
    subtitle: "Clinical & Patient Portals",
    image: healthcareImg,
    groundTruth: 28,
    correctFR: 22,
    correctNFR: 3,
    misclassified: 1,
    omitted: 2,
    omissionRate: "7.1%",
  },
  {
    id: "04",
    title: "Food Delivery",
    subtitle: "Real-Time Order Logistics",
    image: foodDeliveryImg,
    groundTruth: 31,
    correctFR: 26,
    correctNFR: 5,
    misclassified: 0,
    omitted: 3,
    omissionRate: "9.7%",
  },
];

function Results({ className }) {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const revealRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const introLetters = introRef.current.querySelectorAll(".intro-letter");
      const letters = revealRef.current.querySelectorAll(".result-letter");
      const cards = revealRef.current.querySelectorAll(".result-card");

      gsap.set(introLetters, { opacity: 0, x: -24 });
      gsap.set(revealRef.current, { autoAlpha: 0 });
      gsap.set(letters, { opacity: 0, x: -24 });
      gsap.set(cards, { opacity: 0, y: 40, scale: 0.92 });

      // Staggered letter slide-in as Results enters the viewport (same motion as RESULTS)
      gsap.to(introLetters, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.015, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "top top",
          scrub: 2,
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2100",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Brief beat on the monumental statement before fading
      tl.to({}, { duration: 0.25 });

      // Fade out the monumental intro text
      tl.to(introRef.current, {
        autoAlpha: 0,
        y: -30,
        scale: 0.96,
        duration: 0.7,
        ease: "power2.inOut",
      });

      // Reveal underlying RESULTS + 4 folder cards stage
      tl.to(
        revealRef.current,
        {
          autoAlpha: 1,
          duration: 0.25,
          ease: "power1.out",
        },
        "-=0.2",
      );

      // Vertical R-E-S-U-L-T-S letters slide in
      tl.to(
        letters,
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: "power3.out",
        },
        "<",
      );

      // 4 folder cards emerge on the right
      tl.to(
        cards,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
        },
        "-=0.45",
      );

      // Extra scroll hold after all 4 cards appear so visitors can explore before unpinning
      tl.to({}, { duration: 1.2 });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative ${className || ""} z-10 h-screen w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.08)_0%,transparent_55%),linear-gradient(to_bottom,#0D1D30_0%,#081322_28%,#050B14_64%,#04070E_100%)]`}
    >
      {/* Uneven atmospheric cyan haze kept inside bounds so overflow-hidden never clips a seam */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-[14%] right-[2%] h-[300px] w-[48%] rounded-full bg-cyan-500/18 blur-[120px]" />
        <div className="absolute top-[20%] left-[-4%] h-[280px] w-[42%] rounded-full bg-cyan-900/30 blur-[120px]" />
      </div>

      {/* Stage 1: Full-Page Monumental Intro Heading (fades out on scroll) */}
      <div
        ref={introRef}
        className="absolute inset-0 z-20 flex items-center justify-center px-6 lg:px-30 select-none text-center"
      >
        <h2
          className="w-full text-[clamp(2.5rem,5.4vw,6.2rem)] font-bold uppercase leading-[1.06] tracking-[-0.03em]"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          {INTRO_SEGMENTS.map((segment, segIdx) => {
            const gradientClass = segment.highlight
              ? "bg-gradient-to-tr from-cyan-400/65 via-cyan-200/90 to-white bg-clip-text text-transparent"
              : "bg-gradient-to-tr from-white/15 via-cyan-200/40 to-cyan-100/75 bg-clip-text text-transparent";

            return segment.text.split(" ").map((word, wordIdx) => (
              <React.Fragment key={`${segIdx}-${wordIdx}`}>
                <span className="inline-block whitespace-nowrap">
                  {word.split("").map((char, charIdx) => (
                    <span
                      key={charIdx}
                      className={`intro-letter inline-block ${gradientClass}`}
                    >
                      {char}
                    </span>
                  ))}
                </span>{" "}
              </React.Fragment>
            ));
          })}
        </h2>
      </div>

      {/* Stage 2: Underneath — Vertical RESULTS (Left) + 4 Layered Folder Cards (Right) */}
      <div
        ref={revealRef}
        className="relative z-10 flex h-full w-full items-center gap-10 lg:gap-16 px-6 lg:px-30 py-8"
      >
        {/* Left: Vertical R E S U L T S with Stepped Echo Shadow Replicas */}
        <div
          className="flex shrink-0 flex-col items-center justify-center gap-2 sm:gap-3 xl:gap-4 pr-8 sm:pr-12 select-none"
          style={{ fontFamily: "Orbitron, sans-serif" }}
          aria-label="Results"
        >
          {LETTERS.map((char, idx) => (
            <span
              key={idx}
              className="result-letter relative inline-flex items-center justify-center text-5xl sm:text-6xl xl:text-7xl font-bold leading-none"
            >
              {/* Two stepped ghost replicas echoing to the right */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-[24px] text-cyan-300/10"
              >
                {char}
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-[12px] text-cyan-300/30"
              >
                {char}
              </span>

              {/* Crisp foreground letter */}
              <span className="relative z-10 bg-gradient-to-b from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
                {char}
              </span>
            </span>
          ))}
        </div>

        {/* Right: 4 Layered Domain Folder Cards */}
        <div className="grid flex-1 grid-cols-2 gap-5 lg:gap-6">
          {DOMAINS.map((domain) => (
            <DomainFolderCard key={domain.id} domain={domain} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Results;
