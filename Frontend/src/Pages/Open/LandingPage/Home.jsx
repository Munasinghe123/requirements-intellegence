import React, { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./Hero";
import JoinUs from "./JoinUs";
import Results from "./Results";
import ProblemStatement from "./Problem-Statement";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import FAQ from "./FAQ";

function Home() {
  const rootRef = useRef(null);

  // Runs after every section has registered its ScrollTriggers (parent effects run last).
  //
  // Every pinned section's start/end is a pixel position measured once. If ANYTHING above a
  // pin changes height afterwards (web font swap, late image, content change), all pins below
  // are left pointing at stale positions -> early jumps, duplicated sections, black gaps.
  // Instead of chasing each cause, watch the page's real layout and re-measure when it moves.
  useEffect(() => {
    // Chrome restores the old scroll offset on reload *before* the pins are measured.
    const prevRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    ScrollTrigger.clearScrollMemory("manual");
    window.scrollTo(0, 0);

    let cancelled = false;
    let timer;
    const resync = () => {
      if (cancelled) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    const scheduleResync = () => {
      clearTimeout(timer);
      timer = setTimeout(resync, 150);
    };

    resync();

    // 1) Any change in the page's actual height (fonts, images, anything) -> re-measure.
    //    The refresh itself settles to the same height, so this can't loop.
    let lastHeight = rootRef.current?.offsetHeight ?? 0;
    const resizeObserver = new ResizeObserver(([entry]) => {
      const height = Math.round(entry.contentRect.height);
      if (Math.abs(height - lastHeight) < 2) return;
      lastHeight = height;
      scheduleResync();
    });
    if (rootRef.current) resizeObserver.observe(rootRef.current);

    // 2) Web fonts can change element *widths* without changing page height
    //    (e.g. the Solution marquee length that drives the Problem pin duration).
    //    "loadingdone" fires every time a batch of fonts finishes - unlike fonts.ready,
    //    which may already be resolved before custom web fonts finish downloading.
    document.fonts?.addEventListener("loadingdone", scheduleResync);
    document.fonts?.ready.then(scheduleResync);
    window.addEventListener("load", scheduleResync);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      resizeObserver.disconnect();
      document.fonts?.removeEventListener("loadingdone", scheduleResync);
      window.removeEventListener("load", scheduleResync);
      window.history.scrollRestoration = prevRestoration;
    };
  }, []);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      <div className="bg-[#04070E]">
        <div className="bg-[#0D1D30]">
          <Hero />
        </div>
        <ProblemStatement className="scroll-section" />
        <Features className="scroll-section" />
        <HowItWorks className="scroll-section" />
        <Results className="scroll-section" />
         <FAQ className="scroll-section" />
      </div>
      <JoinUs className="scroll-section" />
    </div>
  );
}

export default Home;
