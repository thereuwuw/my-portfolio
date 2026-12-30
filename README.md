# Personal portfolio

A portfolio for a developer and UI/UX designer, with a Modern Celestial visual identity. Built with Next.js (App Router), TypeScript, Tailwind CSS, Motion, and Lucide icons.

## Run it

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, and `npx tsc --noEmit` for type checking.

## Make it yours

Unknown details are never guessed. Missing project details are left out, and missing contact links show as "Not added yet".

| What | Where |
| --- | --- |
| Name, email, LinkedIn, GitHub, portrait | `src/data/site.ts` |
| Work and organization history | `src/data/experience.ts` (set `isPlaceholder: false`) |
| Education | `src/data/education.ts` (set `isPlaceholder: false`) |
| Projects and case studies | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Interests | `src/data/interests.ts` |
| Resume | Add `public/resume.pdf`; the download buttons appear on the next build |

### Case studies

Each project has a `sections` object. Add any of these keys and the chapter appears in the right order: `overview`, `challenge`, `goals`, `research`, `ideation`, `design`, `development`, `solution`, `decisions`, `testing`, `outcomes`, `reflection`. Leave out what doesn't apply.

```ts
sections: {
  challenge: {
    paragraphs: ["What made this hard…"],
    points: ["An optional list item"],
    images: [{ src: "/images/projects/viom/flow.png", alt: "…", width: 1600, height: 900 }],
  },
},
links: { demo: "https://…", source: "https://…", prototype: "https://…" },
```

`status` separates completed products, prototypes, concepts, and research projects. When you replace a cover with real product imagery, set `coverIsIllustration: false` to remove the "illustrative artwork" caption.

## Contact form

`src/app/api/contact/route.ts` sends mail through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`. Until all three are set, the form tells visitors their message was not sent.

The route validates input and has a honeypot field, but no rate limit. Add one (for example a Vercel Firewall rule on `/api/contact`) before sharing the site widely.

## Deploy to Vercel

1. Push the repository to GitHub and import it in Vercel.
2. Add the variables from `.env.example`. Set `NEXT_PUBLIC_SITE_URL` if you use a custom domain.
3. Deploy, then send yourself a test message and check a shared link preview.

## Structure

```
src/app          Routes, metadata, sitemap, robots, social image, contact API
src/components   layout, home, projects, about, contact, mascot, ui
src/data         All site content
src/lib          Metadata, validation, resume check, helpers
src/types        Data models
src/proxy.ts     Returns a real 404 for unknown project addresses
public/mascot    Five mascot poses (original SVGs)
public/images    Project covers and interest artwork (original SVGs)
```

Design tokens for both themes are in `src/app/globals.css`.
