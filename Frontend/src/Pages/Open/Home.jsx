import React from "react";
import Hero from "./Hero";
import JoinUs from "./JoinUs";
import Results from "./Results";
import ProblemStatement from "./Problem-Statement";

function Home() {
  return (
    <div>
      {/* Solid obsidian backdrop blocks the sticky curtain Footer from ever peeking through GSAP pin-spacers */}
      <div className="bg-[#04070E]">
        <div className="bg-[#0D1D30]">
          <Hero />
        </div>
        
        <ProblemStatement className="scroll-section" />
        <Results className="scroll-section" />
      </div>
      <JoinUs className="scroll-section" />
    </div>
  );
}

export default Home;
