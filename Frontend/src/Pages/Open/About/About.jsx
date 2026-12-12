import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutHero from "./AboutHero";
import AboutStory from "./AboutStory";
import AboutMissionVision from "./AboutMissionVision";
import AboutOriginStory from "./AboutOriginStory";
import AboutDeveloper from "./AboutDeveloper";
import JoinUs from "../LandingPage/JoinUs";


gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const pageRef = useRef(null);
  const contentRef = useRef(null);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".about-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="min-h-screen w-full bg-[#04070E] text-white overflow-x-clip"
    >
      <AboutHero onExploreClick={scrollToContent} />
      <AboutStory sectionRef={contentRef} />
      <AboutMissionVision />
      <AboutOriginStory />
      <AboutDeveloper />
      <JoinUs />
    </main>
  );
}
