import Link from "next/link";
import { site } from "@/data/site";

export function Wordmark() {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 items-center gap-2.5 rounded-sm text-lg font-semibold tracking-tight"
    >
      <svg viewBox="8 24 224 148" aria-hidden className="h-6 w-auto shrink-0">
        <path
          d="M62 164C34 164 16 146 16 122C16 100 32 84 52 81C56 52 82 32 112 32C140 32 162 48 170 72C200 70 224 92 224 120C224 146 204 164 178 164Z"
          className="fill-periwinkle"
        />
        <circle cx="98" cy="108" r="11" className="fill-navy" />
        <circle cx="142" cy="108" r="11" className="fill-navy" />
      </svg>
      {site.shortName}
    </Link>
  );
}
