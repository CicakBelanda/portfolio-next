import Image from "next/image";

/**
 * One technology: icon (or a Geist Mono monogram fallback) above its name.
 * Hover (CSS only): the tile lifts slightly and the monogram fills with the
 * Tertiary accent, keeping dark text for contrast. A fixed minimum height
 * keeps every tile the same size, even when a name wraps to two lines.
 */
export default function SkillTile({ skill }) {
  return (
    <li className="group/skill flex min-h-28 flex-col justify-between gap-3 rounded-control border border-line bg-primary p-3 transition-[translate,border-color] duration-(--duration-base) ease-out-quart hover:-translate-y-0.5 hover:border-line-strong">
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-control border border-line font-mono text-label text-secondary transition-[background-color,border-color,color] duration-(--duration-base) ease-out-quart group-hover/skill:border-tertiary group-hover/skill:bg-tertiary group-hover/skill:text-primary"
      >
        {skill.icon ? (
          <Image src={skill.icon} alt="" width={20} height={20} />
        ) : (
          skill.abbreviation
        )}
      </span>
      <span className="min-w-0 text-sm leading-snug text-secondary">{skill.name}</span>
    </li>
  );
}
