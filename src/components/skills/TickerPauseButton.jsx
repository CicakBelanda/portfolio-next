"use client";

import { useRef, useState } from "react";

/**
 * Pause / play control for the skills ticker (WCAG 2.2.2: moving content
 * that lasts more than five seconds needs a way to stop it). Sets
 * `data-paused` on the enclosing `[data-ticker]`; the CSS does the rest.
 * Hidden under reduced motion, where the ticker does not move.
 */
export default function TickerPauseButton() {
  const ref = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  function toggle() {
    const ticker = ref.current?.closest("[data-ticker]");
    const next = !isPaused;
    if (ticker) {
      if (next) ticker.dataset.paused = "true";
      else delete ticker.dataset.paused;
    }
    setIsPaused(next);
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={isPaused}
      onClick={toggle}
      className="inline-flex min-h-11 items-center gap-2 rounded-control px-2 font-mono text-label uppercase text-muted transition-[color] duration-(--duration-fast) ease-out-quart hover:text-secondary motion-reduce:hidden"
    >
      <span aria-hidden="true" className="text-tertiary">
        {isPaused ? "▶" : "❚❚"}
      </span>
      {isPaused ? "Play motion" : "Pause motion"}
    </button>
  );
}
