import Image from "next/image";
import PortraitViewfinder from "@/components/sections/PortraitViewfinder";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";

/**
 * Hero profile image. With a real photo, Next.js Image preloads it (it is
 * above the fold) and serves responsive sizes. Without one, a clearly
 * labelled placeholder frame keeps the layout stable.
 *
 * Phase 11: the photo drifts slightly inside its frame as the page scrolls
 * (`.parallax-media`, CSS scroll-driven, large screens only), and a
 * viewfinder overlay tracks the pointer on desktop. The frame hides the
 * custom cursor ring so the two effects never compete.
 */
export default function HeroPortrait({ portrait }) {
  return (
    <div
      data-cursor="hide"
      className="relative aspect-[3/4] overflow-hidden rounded-card border border-line bg-surface"
    >
      {portrait ? (
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          preload
          sizes="(min-width: 1024px) 34vw, (min-width: 640px) 24rem, 80vw"
          className="parallax-media object-cover"
        />
      ) : (
        <MediaPlaceholder label="Profile photo" className="absolute inset-0" />
      )}
      <PortraitViewfinder />
    </div>
  );
}
