import { Mail } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { navigation, site } from "@/data/site";
import { Wordmark } from "./Wordmark";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClasses =
  "inline-flex min-h-11 items-center gap-2.5 rounded-sm text-softblue underline-offset-4 hover:text-white hover:underline";

export async function Footer() {
  const year = await getCurrentYear();
  const socials = [
    { label: "GitHub", href: site.github, icon: GitHubIcon },
    { label: "LinkedIn", href: site.linkedin, icon: LinkedInIcon },
    { label: "Email", href: site.email && `mailto:${site.email}`, icon: Mail },
  ].filter((social) => social.href);

  return (
    <footer className="on-night relative overflow-hidden bg-night-deep text-white">
      <svg
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden
        className="pointer-events-none absolute -right-40 -bottom-72 w-[37.5rem] stroke-periwinkle opacity-25"
      >
        <circle cx="300" cy="300" r="180" />
        <circle cx="300" cy="300" r="240" />
        <circle cx="300" cy="300" r="298" />
      </svg>
      <Container className="relative py-16">
        <div className="layout-grid gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <p className="text-h2 font-semibold">Thanks for stopping by!</p>
            <p className="mt-4 max-w-md font-serif text-xl leading-relaxed text-softblue italic">
              {site.statement}
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="col-span-2 md:col-span-4 lg:col-span-2 lg:col-start-9"
          >
            <ul>
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={linkClasses}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {socials.length > 0 && (
            <ul className="col-span-2 md:col-span-4 lg:col-span-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a href={href ?? undefined} className={linkClasses}>
                    <Icon className="size-4.5" aria-hidden />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/15 pt-6">
          <Wordmark />
          <p className="text-sm text-softblue">
            © {year} {site.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
