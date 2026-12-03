"use client";

import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

const INTERACTIVE = 'a[href], button, [role="button"], summary, label[for], select';
const TEXT_ENTRY = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, [contenteditable="true"]';

/**
 * Custom cursor (PRD Section 5.1): a small dot at the pointer and an outer
 * ring that follows with a short ease.
 *
 * - Desktop only: mounts its listeners only for a mouse-like pointer that
 *   can hover; never on touch, never under reduced motion.
 * - The native cursor stays visible; this is an accent, not a replacement.
 * - Feedback: the ring grows on links, buttons, and cards with a link; it
 *   hides over text fields and areas marked `data-cursor="hide"`.
 * - Positions are written straight to `translate`; the ring's easing loop
 *   runs only while it is catching up, then stops.
 */
export default function CustomCursor() {
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!root || !dot || !ring || prefersReducedMotion) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;

    let pointerX = 0;
    let pointerY = 0;
    let ringX = 0;
    let ringY = 0;
    let frameId = null;

    function follow() {
      ringX += (pointerX - ringX) * 0.22;
      ringY += (pointerY - ringY) * 0.22;
      ring.style.translate = `${ringX}px ${ringY}px`;
      const settled = Math.abs(pointerX - ringX) < 0.1 && Math.abs(pointerY - ringY) < 0.1;
      frameId = settled ? null : requestAnimationFrame(follow);
    }

    function handlePointerMove(event) {
      if (event.pointerType !== "mouse") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      dot.style.translate = `${pointerX}px ${pointerY}px`;

      if (root.dataset.visible !== "true") {
        ringX = pointerX;
        ringY = pointerY;
        ring.style.translate = `${ringX}px ${ringY}px`;
        root.dataset.visible = "true";
      }
      frameId ??= requestAnimationFrame(follow);
    }

    function handlePointerOver(event) {
      const target = event.target instanceof Element ? event.target : null;
      let state = "default";
      if (target?.closest('[data-cursor="hide"]') || target?.closest(TEXT_ENTRY)) state = "hidden";
      else if (target?.closest(INTERACTIVE)) state = "link";
      root.dataset.state = state;
    }

    function handlePointerDown() {
      root.dataset.pressed = "true";
    }

    function handlePointerUp() {
      delete root.dataset.pressed;
    }

    function handleLeaveWindow() {
      root.dataset.visible = "false";
    }

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeaveWindow);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("pointerleave", handleLeaveWindow);
      root.dataset.visible = "false";
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} aria-hidden="true" className="cursor">
      <span ref={ringRef} className="cursor-ring" />
      <span ref={dotRef} className="cursor-dot" />
    </div>
  );
}
