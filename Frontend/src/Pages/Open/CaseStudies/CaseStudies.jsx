import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { CASE_STUDIES } from "./caseStudiesData";
import CaseStudiesHero from "./CaseStudiesHero";
import CaseStudiesList from "./CaseStudiesList";
import JoinUs from "../LandingPage/JoinUs";

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState("All");
  const pageRef = useRef(null);
  const studiesRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cs-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    }, pageRef);

    return () => ctx.revert();
  }, [activeFilter]);

  const filteredCases =
    activeFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.domain === activeFilter);

  const scrollToStudies = () => {
    studiesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main
      ref={pageRef}
      className="min-h-screen w-full bg-[#04070E] text-white overflow-x-clip"
    >
      <CaseStudiesHero
        previewStudy={filteredCases[0] || CASE_STUDIES[0]}
        onExploreClick={scrollToStudies}
      />

      <CaseStudiesList
        studiesRef={studiesRef}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        filteredCases={filteredCases}
      />

      <JoinUs />
    </main>
  );
}
