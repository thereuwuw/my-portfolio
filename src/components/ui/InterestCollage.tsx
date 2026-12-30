import Image from "next/image";
import { interests } from "@/data/interests";
import { cn } from "@/lib/utils";

/** Collage of personal interests, shared by the homepage and the About page. */
export function InterestCollage() {
  return (
    <ul className="grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] md:gap-5 lg:grid-cols-4">
      {interests.map((interest) => (
        <li
          key={interest.title}
          className={cn("group relative overflow-hidden rounded-card", interest.span)}
        >
          <Image
            src={interest.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <p className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-full bg-white px-4 py-1.5 text-sm font-medium text-navy sm:bottom-4 sm:left-4 sm:text-base">
            {interest.title}
          </p>
        </li>
      ))}
    </ul>
  );
}
