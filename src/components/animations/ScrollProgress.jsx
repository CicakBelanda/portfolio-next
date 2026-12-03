"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll progress indicator (PRD Section 5.4): a thin Tertiary line across
 * the top of the viewport that fills as the page scrolls.
 *
 * Where the browser supports CSS scroll-driven animations, CSS alone drives
 * it (`.scroll-progress-bar` in globals.css) and this component adds no
 * listeners. Elsewhere it falls back to one passive scroll listener batched
 * with requestAnimationFrame. Decorative: hidden from assistive technology.
 */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || CSS.supports("animation-timeline: scroll()")) return undefined;

    let frameId = null;

    function update() {
      frameId = null;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      bar.style.setProperty("--scroll-progress", String(Math.min(Math.max(progress, 0), 1)));
    }

    function schedule() {
      frameId ??= requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div aria-hidden="true" className="scroll-progress">
      <div ref={barRef} className="scroll-progress-bar" />
    </div>
  );
}
