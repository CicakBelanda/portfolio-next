import SiteIntroController from "@/components/animations/SiteIntroController";

// Runs during HTML parsing, before the first paint, so the intro never
// flashes in after the hero has appeared. It plays only when all are true:
// - the visitor enters on the homepage ("/");
// - it has not played in this browser session (refreshes do not replay it);
// - the visitor does not prefer reduced motion.
// Without JavaScript, or if storage is unavailable, the intro never shows.
// Failsafe: if the controller never takes over (for example, a script
// error), the intro removes itself after 4 seconds.
const INTRO_SCRIPT = `(function(){try{var el=document.getElementById("site-intro");if(!el||location.pathname!=="/"||sessionStorage.getItem("kjh-intro-played")||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("kjh-intro-played","1");el.setAttribute("data-state","playing");el.removeAttribute("hidden");setTimeout(function(){if(el.getAttribute("data-state")==="playing"){el.setAttribute("data-state","done");el.hidden=true;window.dispatchEvent(new Event("site-intro:end"))}},4000)}catch(e){}})();`;

/**
 * Cinematic intro (PRD Section 5.2): a short full-screen "boot" sequence that
 * slides away to reveal the homepage. About 1.2s, then a 0.6s exit.
 *
 * - The hero is rendered underneath the whole time and stays in the
 *   accessibility tree; the overlay itself is hidden from assistive
 *   technology. Hero animations wait until the intro leaves.
 * - Any key, click, tap, or scroll skips it immediately.
 * - Plays once per session, only on the homepage, never under reduced
 *   motion; internal navigation never replays it (the layout persists).
 * - CSS only for the sequence; SiteIntroController handles timing and skip.
 */
export default function SiteIntro({ name, title }) {
  return (
    <>
      <div id="site-intro" hidden aria-hidden="true" suppressHydrationWarning className="site-intro">
        <div className="mx-auto flex h-full w-full max-w-site flex-col justify-end gap-5 px-gutter pb-[14vh]">
          <p className="site-intro-line font-mono text-label uppercase text-muted" style={{ "--line": 0 }}>
            <span className="text-tertiary">{"> "}</span>
            initializing portfolio
          </p>
          <p className="site-intro-line text-display" style={{ "--line": 1 }}>
            {name}
          </p>
          <p
            className="site-intro-line font-mono text-sm uppercase tracking-[0.08em] text-secondary"
            style={{ "--line": 2 }}
          >
            <span className="text-tertiary">{"// "}</span>
            {title}
          </p>
          <div
            className="site-intro-line flex items-center gap-4 pt-4 font-mono text-label text-muted"
            style={{ "--line": 3 }}
          >
            <span className="relative block h-px flex-1 bg-line">
              <span className="site-intro-fill absolute inset-0 block origin-left bg-tertiary" />
            </span>
            <span className="site-intro-count w-10 text-right tabular-nums" />
          </div>
          <p className="font-mono text-label uppercase text-muted">
            <span className="pointer-coarse:hidden">Press any key to skip</span>
            <span className="hidden pointer-coarse:inline">Tap to skip</span>
          </p>
        </div>
      </div>
      {/*
        The script is parsed from markup so the browser runs it during the
        initial page load only. React never creates a <script> element on the
        client, so client renders never run it (and never warn about it).
      */}
      <div hidden dangerouslySetInnerHTML={{ __html: `<script>${INTRO_SCRIPT}</script>` }} />
      <SiteIntroController />
    </>
  );
}
