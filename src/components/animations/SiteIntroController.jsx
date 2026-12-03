"use client";

import { useEffect } from "react";

const PLAY_DURATION = 1250; // ms before the intro starts leaving on its own
const LEAVE_DURATION = 600; // matches .site-intro[data-state="leaving"] in globals.css
const SKIP_DURATION = 300; // matches the [data-skipped] variant

export const INTRO_END_EVENT = "site-intro:end";

/**
 * Drives the intro rendered by SiteIntro: ends it after the sequence, or
 * immediately when the visitor presses a key, clicks, taps, or scrolls.
 * When it starts leaving it dispatches INTRO_END_EVENT so hero animations
 * can begin. Renders nothing.
 */
export default function SiteIntroController() {
  useEffect(() => {
    const intro = document.getElementById("site-intro");
    if (!intro || intro.hidden || intro.dataset.state !== "playing") return undefined;

    let playTimer;
    let hideTimer;
    const SKIP_EVENTS = ["keydown", "pointerdown", "wheel", "touchstart"];

    function leave(skipped) {
      if (intro.dataset.state !== "playing") return;
      clearTimeout(playTimer);
      SKIP_EVENTS.forEach((type) => window.removeEventListener(type, skip));
      if (skipped) intro.dataset.skipped = "true";
      intro.dataset.state = "leaving";
      window.dispatchEvent(new Event(INTRO_END_EVENT));
      hideTimer = setTimeout(
        () => {
          intro.dataset.state = "done";
          intro.hidden = true;
        },
        skipped ? SKIP_DURATION : LEAVE_DURATION,
      );
    }

    function skip() {
      leave(true);
    }

    playTimer = setTimeout(() => leave(false), PLAY_DURATION);
    SKIP_EVENTS.forEach((type) => window.addEventListener(type, skip, { passive: true }));

    return () => {
      clearTimeout(playTimer);
      clearTimeout(hideTimer);
      SKIP_EVENTS.forEach((type) => window.removeEventListener(type, skip));
      // Timers only: in development, Strict Mode re-runs this Effect and the
      // intro simply continues. The inline script's failsafe guarantees the
      // page is never left covered.
    };
  }, []);

  return null;
}
