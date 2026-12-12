import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STORY_WORDS =
  "Software projects rarely stall because of bad code - they stall because critical requirements are buried in unstructured calls and vague requests, leading to costly rework and missed edge cases mid-development. ReqIntel fixes this at the source by capturing stakeholder discussions, automatically structuring Functional and Non-Functional requirements, surfacing ambiguities early, and giving clients a clear space to review and sign off before engineering begins.".split(
    " ",
  );

export default function AboutStory({ sectionRef }) {
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = textRef.current?.querySelectorAll(".story-word");
      if (!words?.length) return;

      gsap.fromTo(
        words,
        { color: "rgba(148, 163, 184, 0.28)" },
        {
          color: "#FFFFFF",
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 78%",
            end: "bottom 48%",
            scrub: 0.6,
          },
        },
      );
    }, textRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-reveal w-full h-fit px-6 lg:px-30 my-12 sm:my-14 scroll-mt-28 flex flex-col items-center justify-center text-center"
    >
      <div className="mx-auto">
        <p
          ref={textRef}
          className="text-base sm:text-lg lg:text-4xl leading-relaxed font-medium tracking-tight"
        >
          {STORY_WORDS.map((word, idx) => (
            <React.Fragment key={idx}>
              <span className="story-word text-slate-400/30">{word}</span>
              {idx < STORY_WORDS.length - 1 ? " " : ""}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
