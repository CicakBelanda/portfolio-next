import { ViewTransition } from "react";

// Navigation types, set with `transitionTypes` on <Link>:
// - "page-open": standard navigation; a short fade (subtle).
// - "project-open": opening a project; the page recedes and the project
//   wipes in (dramatic), alongside the detail page's own entrance.
// Navigations without a type (browser back/forward, refresh) do not animate.
const ENTER = { "page-open": "page-enter", "project-open": "project-enter", default: "none" };
const EXIT = { "page-open": "page-exit", "project-open": "project-exit", default: "none" };

/**
 * Page transition wrapper (PRD Section 5.3), using React's built-in
 * <ViewTransition> and the browser View Transitions API: no animation
 * library and no extra configuration. Wrap each page's <main> (not the
 * layout, which persists). Animations live in globals.css under
 * "Page transitions"; reduced motion removes them. In browsers without the
 * API, navigation works normally without animation.
 */
export default function PageTransition({ children }) {
  return (
    <ViewTransition enter={ENTER} exit={EXIT} default="none">
      {children}
    </ViewTransition>
  );
}
