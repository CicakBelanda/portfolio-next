"use client";

import { useRef } from "react";
import useMagnetic from "@/hooks/useMagnetic";
import { cn } from "@/lib/cn";

/**
 * Magnetic wrapper for buttons and other key actions (PRD Section 5.8).
 * Uses the same `useMagnetic` hook and `.magnetic` class as the project
 * cards: desktop fine pointer only, never under reduced motion. The drift is
 * on this wrapper, so the wrapped control keeps its own press feedback.
 */
export default function Magnetic({ strength = 6, className, children }) {
  const ref = useRef(null);
  useMagnetic(ref, { strength });

  return (
    <span ref={ref} className={cn("magnetic inline-flex", className)}>
      {children}
    </span>
  );
}
