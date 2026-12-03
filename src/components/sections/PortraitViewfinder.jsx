"use client";

import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

/**
 * Hero interactive visual (Phase 3.9): a camera-style viewfinder over the
 * portrait. Corner brackets are always shown; on desktop, hovering the
 * portrait shows crosshair lines and a coordinate readout that track the
 * pointer. Touch devices and reduced motion get the static brackets only.
 * Decorative: hidden from assistive technology. Updates are batched with
 * requestAnimationFrame and only run while the pointer is over the portrait.
 */
export default function PortraitViewfinder() {
  const ref = useRef(null);
  const readoutRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const overlay = ref.current;
    const frame = overlay?.parentElement;
    const readout = readoutRef.current;
    if (!overlay || !frame || !readout || prefersReducedMotion) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;

    let frameId = null;
    let x = 0.5;
    let y = 0.5;

    function render() {
      frameId = null;
      overlay.style.setProperty("--vf-x", `${x * 100}%`);
      overlay.style.setProperty("--vf-y", `${y * 100}%`);
      readout.textContent = `X ${x.toFixed(2)} · Y ${y.toFixed(2)}`;
    }

    function handlePointerMove(event) {
      const rect = frame.getBoundingClientRect();
      x = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
      y = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
      frameId ??= requestAnimationFrame(render);
    }

    function handlePointerEnter() {
      overlay.dataset.active = "true";
    }

    function handlePointerLeave() {
      delete overlay.dataset.active;
    }

    frame.addEventListener("pointermove", handlePointerMove);
    frame.addEventListener("pointerenter", handlePointerEnter);
    frame.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      frame.removeEventListener("pointermove", handlePointerMove);
      frame.removeEventListener("pointerenter", handlePointerEnter);
      frame.removeEventListener("pointerleave", handlePointerLeave);
      delete overlay.dataset.active;
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={ref} aria-hidden="true" className="viewfinder pointer-events-none absolute inset-0">
      <span className="viewfinder-corner top-3 left-3 border-t border-l" />
      <span className="viewfinder-corner top-3 right-3 border-t border-r" />
      <span className="viewfinder-corner bottom-3 left-3 border-b border-l" />
      <span className="viewfinder-corner right-3 bottom-3 border-r border-b" />
      <span className="viewfinder-line viewfinder-line-x" />
      <span className="viewfinder-line viewfinder-line-y" />
      <span
        ref={readoutRef}
        className="viewfinder-readout absolute bottom-3 left-1/2 -translate-x-1/2 rounded-control border border-line bg-primary/80 px-2 py-1 font-mono text-label text-secondary tabular-nums"
      >
        X 0.50 · Y 0.50
      </span>
    </div>
  );
}
