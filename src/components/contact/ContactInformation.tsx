import { FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { site } from "@/data/site";
import { hasResume, RESUME_PATH } from "@/lib/resume";
import { isExternalUrl } from "@/lib/utils";

export function ContactInformation() {
  const methods = [
    {
      label: "Email",
      icon: Mail,
      href: site.email && `mailto:${site.email}`,
      text: site.email,
    },
    {
      label: "LinkedIn",
      icon: LinkedInIcon,
      href: site.linkedin,
      text: "Connect on LinkedIn",
    },
    {
      label: "GitHub",
      icon: GitHubIcon,
      href: site.github,
      text: "See my code on GitHub",
    },
    {
      label: "Resume",
      icon: FileText,
      href: hasResume() ? RESUME_PATH : null,
      text: "Download my resume",
    },
  ];

  return (
    <ul className="border-t border-border">
      {methods.map(({ label, icon: Icon, href, text }) => (
        <li key={label} className="flex items-center gap-4 border-b border-border py-4">
          <Icon aria-hidden className="size-6 shrink-0 text-secondary" />
          <div className="min-w-0">
            <p className="text-sm text-muted">{label}</p>
            {href ? (
              <a
                href={href}
                download={label === "Resume" ? true : undefined}
                {...(isExternalUrl(href) && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="inline-block rounded-sm py-1 font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
              >
                {text}
                {isExternalUrl(href) && (
                  <span className="sr-only"> (opens in a new tab)</span>
                )}
              </a>
            ) : (
              <p className="py-1 text-muted italic">Not added yet</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
