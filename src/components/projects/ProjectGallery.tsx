import Image from "next/image";
import type { ProjectImage } from "@/types/project";

/** Images with optional captions. The first image spans the full width. */
export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {images.map((image) => (
        <figure key={image.src} className="first:sm:col-span-2">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 800px, 100vw"
            className="h-auto w-full rounded-card bg-tint"
          />
          {image.caption && (
            <figcaption className="mt-3 text-sm text-muted">
              {image.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
