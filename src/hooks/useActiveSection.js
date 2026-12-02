import { useEffect, useState } from "react";

/**
 * Tracks which page section is currently in the middle band of the viewport.
 * `sectionKey` is a comma-separated list of section ids (a string keeps the
 * effect stable between renders). Returns the active id, or null.
 * Uses IntersectionObserver only: no scroll listeners.
 */
export default function useActiveSection(sectionKey) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const sections = sectionKey
      .split(",")
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [sectionKey]);

  return activeId;
}
