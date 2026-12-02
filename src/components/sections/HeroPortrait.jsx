import Image from "next/image";

/**
 * Hero profile image. With a real photo, Next.js Image preloads it (it is
 * above the fold) and serves responsive sizes. Without one, a clearly
 * labelled placeholder frame keeps the layout stable.
 */
export default function HeroPortrait({ portrait }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-line bg-surface">
      {portrait ? (
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          preload
          sizes="(min-width: 1024px) 34vw, (min-width: 640px) 24rem, 80vw"
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label="Profile photo placeholder"
          className="placeholder-grid absolute inset-0 flex flex-col items-center justify-center gap-2"
        >
          <span className="font-mono text-label uppercase text-muted">Profile photo</span>
          <span className="font-mono text-label uppercase text-tertiary">Placeholder</span>
        </div>
      )}
    </div>
  );
}
