/**
 * Personal details used across the whole site.
 * Start here when making the portfolio your own: replace the name, then fill in
 * the contact links. Anything left as `null` is hidden or labelled "not added
 * yet", so the site never shows a fake link.
 */
interface SiteConfig {
  name: string;
  /** Shorter form for the header and footer. */
  shortName: string;
  title: string;
  tagline: [string, string];
  description: string;
  statement: string;
  email: string | null;
  linkedin: string | null;
  github: string | null;
  /** e.g. { src: "/images/profile/portrait.jpg", alt: "…", width: 1200, height: 1200 } */
  portrait: { src: string; alt: string; width: number; height: number } | null;
}

export const site: SiteConfig = {
  name: "Theressa Natasha Thebez",
  shortName: "Theressa Thebez",
  title: "Developer & UI/UX Designer",
  tagline: [
    "Designing thoughtful experiences.",
    "Building meaningful products.",
  ],
  description:
    "I'm a developer and UI/UX designer who enjoys turning ideas into intuitive designs and functional digital experiences.",
  statement:
    "A curious mind, a creative heart, always building something meaningful.",
  email: "theressathebez.15@gmail.com",
  linkedin: "https://www.linkedin.com/in/theressathebez",
  github: "https://github.com/theressathebez",
  portrait: null,
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
