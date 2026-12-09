import React from "react";
import Hero from "./Hero";
import JoinUs from "./JoinUs";
import Results from "./Results";
import ProblemStatement from "./Problem-Statement";
import Features from "./Features";
import HowItWorks from "./HowItWorks";

function Home() {
  return (
    <div>
      <div className="bg-[#04070E]">
        <div className="bg-[#0D1D30]">
          <Hero />
        </div>
        <ProblemStatement className="scroll-section" />
        <Features className="scroll-section"/>
        <HowItWorks className="scroll-section"/>
        <Results className="scroll-section" />
      </div>
      <JoinUs className="scroll-section" />
    </div>
  );
}

export default Home;
