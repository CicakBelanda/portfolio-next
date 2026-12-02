"use client";

import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>#*";
const FRAME_INTERVAL = 45; // ms between glyph changes, to avoid flicker

/**
 * Text scramble / decoding effect: characters resolve left to right from
 * random glyphs to the real text, once, after the page loads.
 *
 * - The real text is rendered on the server and is always readable; the
 *   effect only starts after hydration and ends on the real text.
 * - Shorter on small screens; skipped entirely under reduced motion.
 * - Assistive technology reads the visually hidden copy, never the glyphs.
 * Best used with a monospace font so the width never changes.
 */
export default function TextScramble({ text, className }) {
  const textRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const textNode = textRef.current?.firstChild;
    if (!textNode || prefersReducedMotion) return undefined;

    const isCompact = !window.matchMedia("(min-width: 48rem)").matches;
    const duration = isCompact ? 500 : 1000;
    const chars = [...text];
    let frameId;
    let startTime;
    let lastUpdate = 0;

    function scrambled(resolvedCount) {
      return chars
        .map((char, index) =>
          index < resolvedCount || !/[A-Za-z0-9]/.test(char)
            ? char
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        )
        .join("");
    }

    function step(now) {
      startTime ??= now;
      const progress = Math.min((now - startTime) / duration, 1);

      if (progress >= 1) {
        textNode.nodeValue = text;
        return;
      }

      if (now - lastUpdate >= FRAME_INTERVAL) {
        textNode.nodeValue = scrambled(Math.floor(progress * chars.length));
        lastUpdate = now;
      }
      frameId = requestAnimationFrame(step);
    }

    frameId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frameId);
      textNode.nodeValue = text;
    };
  }, [text, prefersReducedMotion]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={textRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
