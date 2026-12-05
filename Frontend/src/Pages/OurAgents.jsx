import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mic, FileCheck2, ShieldCheck } from "lucide-react";

import requirements from "../Images/OurAgents/reqs.png";

gsap.registerPlugin(ScrollTrigger);

function OurAgents({ className }) {
  const wrapRef = useRef(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from(".agent-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".agent-card",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const capabilities = [
    {
      icon: Mic,
      title: "Multi-Modal Elicitation",
      description:
        "Capture requirements from live AI-assisted meetings, audio recordings, or specification documents.",
    },
    {
      icon: FileCheck2,
      title: "Human-in-the-Loop Review",
      description:
        "Collaborate directly with clients to edit, refine, and resolve targeted clarification questions.",
    },
    {
      icon: ShieldCheck,
      title: "Grounded Classification",
      description:
        "Structure functional and ISO 25010 non-functional requirements with verbatim source evidence.",
    },
  ];

  return (
    <div
      ref={wrapRef}
      className={`relative ${className || ""} rounded-t-4xl z-10 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.08)_0%,transparent_55%),linear-gradient(to_bottom,#102235_0%,#0b1726_22%,#050c15_55%,#000000_100%)] min-h-screen w-full`}
    >
      <h1
        className="text-white text-5xl md:text-7xl uppercase font-bold w-full text-center pt-16 px-4"
        style={{ fontFamily: "Orbitron, sans-serif" }}
      >
        Requirements <span className="text-cyan-300">Intelligence</span>
      </h1>

      <section id="about" className="relative px-5 py-16">
        <div className="container mx-auto max-w-5xl">
          <div
            className="
              agent-card relative w-full mx-auto
              p-8 md:p-12 rounded-[32px]
              flex flex-col items-center gap-8
              backdrop-blur-2xl
              border border-cyan-400/20
              shadow-[0_0_40px_rgba(34,211,238,0.15)]
              overflow-hidden
            "
          >
            <img
              src={requirements}
              alt="Requirements Intelligence Agent"
              className="
                relative z-10
                w-44 h-44
                rounded-full
                object-cover
                border border-cyan-300/30
                shadow-[0_0_25px_rgba(34,211,238,0.25)]
              "
            />

            <div className="relative z-10 text-center space-y-3 max-w-2xl">
              <h2
                className="font-['Orbitron'] text-2xl md:text-3xl font-bold tracking-[0.15em] text-white uppercase"
              >
                Requirements Intelligence Agent
              </h2>

              <p className="text-cyan-100/75 leading-relaxed text-base">
                Transforms raw stakeholder conversations, recorded interviews, and
                unstructured documents into clear, verifiable, IEEE 29148-compliant
                software requirements.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 w-full pt-4">
              {capabilities.map((cap) => {
                const CapIcon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="p-5 rounded-2xl bg-white/5 border border-cyan-400/15 hover:border-cyan-400/40 transition-all text-left space-y-2.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                      <CapIcon size={20} />
                    </div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      {cap.title}
                    </h3>
                    <p className="text-xs text-cyan-100/70 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OurAgents;
