"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import useActiveSection from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

const LINK_BASE =
  "relative inline-flex min-h-11 items-center rounded-control text-muted " +
  "transition-[color] duration-(--duration-fast) ease-out-quart hover:text-secondary " +
  "aria-[current=location]:text-secondary";

// Underline that draws from the left: a faint line on hover, a Tertiary
// line under the current section (transform only).
const INDICATOR =
  "after:absolute after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-line-strong " +
  "after:transition-transform after:duration-(--duration-base) after:ease-out-quart " +
  "hover:after:scale-x-100 aria-[current=location]:after:scale-x-100 aria-[current=location]:after:bg-tertiary";

/**
 * Floating technical navbar (PRD Sections 4.1 and 5.7).
 * - Floats above the page; becomes more compact and opaque after scrolling.
 * - Highlights the section in view on the homepage.
 * - Below the md breakpoint, links move into a toggleable menu.
 */
export default function Navbar({ items, siteName }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sentinelRef = useRef(null);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Each item tracks its own section and any section links under it
  // (for example Experience → Education, Publications, Certifications).
  const sectionId = useActiveSection(items.flatMap((item) => item.sectionIds).join(","));
  const activeItem = items.find((item) => item.sectionIds.includes(sectionId));
  const activeId = isHome ? (activeItem?.id ?? null) : null;

  // Compact state: observe a marker at the top of the document instead of
  // listening to scroll events.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return undefined;

    const observer = new IntersectionObserver(([entry]) =>
      setIsScrolled(!entry.isIntersecting),
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // While the mobile menu is open: Escape closes it and returns focus to the
  // toggle; a click or tap outside the navbar closes it.
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (!headerRef.current?.contains(event.target)) setIsMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  // From other pages, links back to the homepage use the subtle page
  // transition. On the homepage they only scroll, so they carry no type.
  const transitionTypes = isHome ? undefined : ["page-open"];

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-6"
      />
      {/* Named for page transitions: the header stays still while pages animate. */}
      <header
        ref={headerRef}
        style={{ viewTransitionName: "site-header" }}
        className="fixed inset-x-0 top-0 z-50 px-gutter pt-3 md:pt-4"
      >
        <div
          data-scrolled={isScrolled}
          className={cn(
            "mx-auto max-w-site rounded-card border border-line bg-primary/70 px-4 py-2.5 backdrop-blur-md",
            "transition-[background-color,border-color,padding] duration-(--duration-base) ease-out-quart",
            "data-[scrolled=true]:border-line-strong data-[scrolled=true]:bg-primary/90 data-[scrolled=true]:py-1",
          )}
        >
          <div className="flex items-center justify-between gap-6">
            <Link
              href="/#home"
              transitionTypes={transitionTypes}
              className="inline-flex min-h-11 min-w-0 items-center font-mono text-label uppercase text-secondary"
            >
              <span className="truncate">{siteName}</span>
            </Link>

            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-1">
                {items.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      transitionTypes={transitionTypes}
                      aria-current={activeId === item.id ? "location" : undefined}
                      className={cn(LINK_BASE, INDICATOR, "px-3 text-sm after:inset-x-3")}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-line transition-[border-color] duration-(--duration-fast) ease-out-quart hover:border-line-strong md:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute top-1/2 left-0 block h-px w-5 bg-secondary transition-transform duration-(--duration-base) ease-out-quart",
                    isMenuOpen ? "rotate-45" : "-translate-y-1",
                  )}
                />
                <span
                  className={cn(
                    "absolute top-1/2 left-0 block h-px w-5 bg-secondary transition-transform duration-(--duration-base) ease-out-quart",
                    isMenuOpen ? "-rotate-45" : "translate-y-1",
                  )}
                />
              </span>
            </button>
          </div>

          {isMenuOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Primary"
              className="mt-2 border-t border-line pt-2 pb-1 md:hidden"
            >
              <ul className="flex flex-col">
                {items.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      transitionTypes={transitionTypes}
                      onClick={closeMenu}
                      aria-current={activeId === item.id ? "location" : undefined}
                      className={cn(LINK_BASE, INDICATOR, "w-full px-2 text-base after:left-2 after:w-6")}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
