"use client";

import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

/**
 * Scroll reveal: fades and slides an element in when it enters the viewport.
 * Styles live in globals.css (`[data-reveal]`).
 *
 * Content is never hidden by default: the server renders it visible, and only
 * elements still below the fold after hydration are switched to the hidden
 * "pending" state before they animate in. Nothing is hidden under reduced
 * motion or without JavaScript.
 *
 * - `as`: element to render (default "div").
 * - `index`: position in a staggered group (0, 1, 2, ...).
 */
export default function Reveal({ as: Tag = "div", index = 0, className, style, children, ...props }) {
  const ref = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion) return undefined;

    if (element.getBoundingClientRect().top < window.innerHeight) return undefined;

    element.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.reveal = "visible";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, [prefersReducedMotion]);

  return (
    <Tag ref={ref} className={className} style={{ "--reveal-index": index, ...style }} {...props}>
      {children}
    </Tag>
  );
}
