import React from "react";
import LandingPage from "./LandingPage";
import WhyUs from "./WhyUs";
import OurAgents from "./OurAgents";

function Home() {
  return (
    <div>
      <LandingPage />
      <OurAgents className="scroll-section" />
      <WhyUs className="scroll-section" />
    </div>
  );
}

export default Home;
