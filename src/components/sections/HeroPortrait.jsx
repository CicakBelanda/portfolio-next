import Image from "next/image";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";

/**
 * Hero profile image. With a real photo, Next.js Image preloads it (it is
 * above the fold) and serves responsive sizes. Without one, a clearly
 * labelled placeholder frame keeps the layout stable.
 */
export default function HeroPortrait({ portrait }) {
  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-card border border-line bg-surface">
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
        <MediaPlaceholder label="Profile photo" className="absolute inset-0" />
      )}
    </div>
  );
}
