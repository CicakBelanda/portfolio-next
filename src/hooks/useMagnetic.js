import { useEffect } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

/**
 * Magnetic hover: the element drifts a few pixels toward the pointer.
 * Sets --magnetic-x / --magnetic-y on the element; pair it with the
 * `.magnetic` class in globals.css, which applies them as a translate.
 *
 * Only runs on devices with a fine pointer that can hover (desktop), and
 * never under reduced motion. Updates are batched with requestAnimationFrame.
 */
export default function useMagnetic(ref, { strength = 6 } = {}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;

    let frameId;

    function setOffset(x, y) {
      element.style.setProperty("--magnetic-x", `${x}px`);
      element.style.setProperty("--magnetic-y", `${y}px`);
    }

    function handlePointerMove(event) {
      const rect = element.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2 * strength;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2 * strength;
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => setOffset(x, y));
    }

    function handlePointerLeave() {
      cancelAnimationFrame(frameId);
      setOffset(0, 0);
    }

    element.addEventListener("pointermove", handlePointerMove);
    element.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      cancelAnimationFrame(frameId);
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", handlePointerLeave);
      setOffset(0, 0);
    };
  }, [ref, strength, prefersReducedMotion]);
}
