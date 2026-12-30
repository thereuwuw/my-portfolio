import Image from "next/image";
import { Mascot } from "@/components/mascot/Mascot";
import type { MascotPose } from "@/components/mascot/MascotIllustration";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Profile photo inside an orbit ring. Until `site.portrait` is set, the mascot
 * stands in for it.
 */
export function Portrait({
  pose = "reading",
  eager = false,
  className,
}: {
  pose?: MascotPose;
  eager?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-square", className)}>
      <div className="absolute inset-[7%] overflow-hidden rounded-full bg-softblue dark:bg-[#2b3180]">
        {site.portrait ? (
          <Image
            src={site.portrait.src}
            alt={site.portrait.alt}
            fill
            sizes="(min-width: 1024px) 420px, 80vw"
            loading={eager ? "eager" : "lazy"}
            className="object-cover"
          />
        ) : (
          <>
            <div
              aria-hidden
              className="absolute inset-x-[-20%] top-[62%] aspect-square rounded-full bg-periwinkle/50"
            />
            <Mascot
              pose={pose}
              eager={eager}
              className="absolute inset-x-[16%] top-[23%]"
            />
          </>
        )}
      </div>
      <svg
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
      >
        <circle cx="200" cy="200" r="190" className="stroke-lavender" strokeWidth="1.5" />
        <circle cx="66" cy="65" r="9" className="fill-gold" />
        <circle cx="371" cy="282" r="6" className="fill-lavender" />
      </svg>
    </div>
  );
}
