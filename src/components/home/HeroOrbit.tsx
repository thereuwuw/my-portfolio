import { Mascot } from "@/components/mascot/Mascot";
import { Sparkle } from "@/components/ui/Sparkle";

const label =
  "absolute hidden rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium sm:block";

/** The mascot at the centre of its orbit; the ring passes behind and in front. */
export function HeroOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[27rem] lg:max-w-none lg:scale-110">
      <div
        aria-hidden
        className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,#7772d8,transparent)] opacity-35 dark:opacity-50"
      />
      <svg
        viewBox="0 0 560 560"
        fill="none"
        aria-hidden
        className="absolute inset-0 size-full"
      >
        <g transform="rotate(-18 280 280)">
          <ellipse cx="280" cy="280" rx="268" ry="196" className="stroke-periwinkle" strokeWidth="1.5" />
          <ellipse cx="280" cy="280" rx="236" ry="104" className="stroke-lavender" strokeWidth="2.5" />
          <circle cx="98" cy="136" r="9" className="fill-lavender" />
          <circle cx="470" cy="419" r="13" className="fill-periwinkle" />
        </g>
      </svg>

      <Mascot
        pose="welcoming"
        alt="A small lavender cloud character waving hello."
        eager
        className="absolute inset-x-[21%] top-[25%]"
      />

      <svg
        viewBox="0 0 560 560"
        fill="none"
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
      >
        <g transform="rotate(-18 280 280)">
          <path d="M44 280A236 104 0 0 0 516 280" className="stroke-lavender" strokeWidth="2.5" />
          <circle cx="368" cy="376" r="15" className="fill-gold" />
        </g>
      </svg>

      <div aria-hidden>
        <span className={`${label} top-[27%] left-[-1%]`}>Design</span>
        <span className={`${label} top-[13%] right-[7%]`}>Development</span>
        <span className={`${label} bottom-[11%] left-[36%]`}>Product thinking</span>
      </div>
      <Sparkle className="absolute top-[12%] left-[38%] size-6" />
      <Sparkle className="absolute right-[4%] bottom-[33%] size-4 [animation-delay:600ms]" />
    </div>
  );
}
