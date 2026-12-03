/**
 * One technology in the skills ticker: logo (or text fallback) beside its
 * name. Logos are single-color SVGs drawn with a CSS mask (`.skill-logo` in
 * globals.css), so every mark shares one size and alignment; on hover a mark
 * takes its official brand color where that color reads on the dark ground.
 * Decorative copies: the ticker hides them from assistive technology and
 * provides one accessible list instead. `isClone` marks repeats used only for
 * the seamless loop; the static (reduced-motion) layout removes them.
 */
export default function SkillTile({ skill, isClone = false }) {
  return (
    <li
      data-clone={isClone || undefined}
      translate="no"
      style={skill.brandColor ? { "--brand": skill.brandColor } : undefined}
      className="skill-tile group/skill flex shrink-0 items-center gap-2.5 rounded-control border border-line bg-surface py-2 pr-3.5 pl-2.5 transition-[border-color,background-color] duration-(--duration-fast) ease-out-quart hover:border-line-strong hover:bg-surface-raised md:gap-3 md:py-2.5 md:pr-4 md:pl-3"
    >
      {skill.icon ? (
        <span className="skill-logo" style={{ "--logo": `url(${skill.icon})` }} />
      ) : (
        <span className="grid h-5 min-w-5 place-items-center rounded-[3px] border border-line-strong px-1 font-mono text-[0.625rem] leading-none text-muted transition-[color,border-color] duration-(--duration-fast) group-hover/skill:border-tertiary group-hover/skill:text-tertiary">
          {skill.abbreviation}
        </span>
      )}
      <span className="text-sm whitespace-nowrap text-secondary">{skill.name}</span>
    </li>
  );
}
