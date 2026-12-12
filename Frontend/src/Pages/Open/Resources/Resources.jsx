import React, { useEffect, useRef } from "react";
import ResourcesHero from "./ResourcesHero";
import JoinUs from "../LandingPage/JoinUs";

export default function Resources() {
  const contentRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen w-full bg-[#04070E] text-white overflow-x-clip">
      <ResourcesHero onExploreClick={scrollToContent} />
      <div ref={contentRef} />
      <JoinUs />
    </main>
  );
}
