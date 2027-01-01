# Muhammad Reky — Portfolio

Personal portfolio of **Muhammad Reky**, web developer & designer from Aceh, Indonesia.
Live: <https://mhrekyy.vercel.app>

A fully static site built with [Astro](https://astro.build): every page is plain HTML,
readable by search engines and visitors without JavaScript. The only JavaScript is a few
small scripts and one form (a React island on `/contact`).

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Astro 6 (static output) |
| Styling | Tailwind CSS 4, design tokens in `src/styles/global.css` |
| Interactivity | One React 19 island (contact form) + small vanilla scripts |
| Contact form | EmailJS (falls back to a `mailto:` form without JS) |
| Images | `astro:assets` — AVIF/WebP, responsive `srcset`, lazy loading |
| Fonts | Self-hosted Newsreader (`public/fonts`) |
| SEO | Per-page titles, meta description, Open Graph, Twitter card, JSON-LD, sitemap |
| Hosting | Vercel |

## Getting started

Requirements: **Node.js 22.12 or newer** (see `engines` in `package.json`).

```bash
npm install
cp .env.example .env   # then fill in the EmailJS values
npm run dev            # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check (`astro check`) and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Type-check only |
| `npm run contributions` | Refresh the GitHub graph (`src/data/contributions.json`) |

## Project structure

```
public/                 favicons, og-image.png, robots.txt, fonts, CV (PDF)
src/
├─ content.config.ts    schemas for the content collections
├─ content/
│  ├─ projects/*.md     one file per project
│  ├─ experience/*.md   one file per job
│  ├─ education.json
│  └─ certificates.json (section is hidden while empty)
├─ data/                site info, navigation, socials, stats, services, process, tech stack
├─ assets/              source images and tech logos (optimised at build time)
├─ components/          Astro components; islands/ holds the React form
├─ layouts/BaseLayout.astro
├─ pages/               index, project, about, contact, 404
├─ scripts/             animations.ts (all pages), home.js (home page)
└─ styles/              global.css (tokens, font, reveal), home.css (home page)
```

## Editing content

All text and numbers live in data files — no component changes needed.

- **Home page**: every text, project, job, tool and certificate is in `src/data/home.ts`.
- **Add a project**: create `src/content/projects/<slug>.md`. Copy an existing file;
  the frontmatter fields are validated by `src/content.config.ts`. Put the cover image
  in `src/assets/projects/` and always write a descriptive `coverAlt`. Leave out
  `cover` to get a typographic placeholder. Links are optional — buttons only appear
  for the links you provide. `type` picks the section on `/project`: `development`
  (web, AI/ML) or `design` (graphic design). `order` sets the position within that section (lower first).
  The home page list is in `src/data/home.ts`.
- **Add a job**: create `src/content/experience/<slug>.md` (newest first by `startYear`).
- **Add a certificate**: add an entry to `src/content/certificates.json`:
  ```json
  [{ "id": "aws-ccp", "title": "AWS Certified Cloud Practitioner", "issuer": "Amazon Web Services", "year": 2026, "url": "https://…" }]
  ```
  The Certificates section on `/about` appears automatically.
- **Stats** (years, clients, projects): `src/data/stats.ts` — the only place these numbers live.
- **Status badge, email, CV path, SEO description**: `src/data/site.ts`.
- **Tech stack marquee**: `src/data/tech.ts` (SVG icons from [Simple Icons](https://simpleicons.org), CC0).
- **CV**: place the PDF at `public/cv-muhammad-reky.pdf`.

## Environment variables

| Variable | Description |
| --- | --- |
| `VITE_APP_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `VITE_APP_EMAILJS_TEMPLATE_ID` | EmailJS template ID (template uses `name`, `email`, `message`) |
| `VITE_APP_EMAILJS_PUBLIC_KEY` | EmailJS public key |

The `VITE_APP_` prefix (see `envPrefix` in `astro.config.mjs`) exposes them because the form runs in the browser — these values
are public by design. Restrict the allowed origins to your domain in the EmailJS
dashboard. On Vercel, add the same variables under **Settings → Environment Variables**.

## Accessibility & performance notes

- One `<h1>` per page, descriptive alt text (enforced for project covers by the schema),
  visible focus ring, skip link, `aria-current` in the navigation.
- Works without JavaScript: content is never hidden unless JS runs; the services
  accordion is native `<details>`; the contact form falls back to `mailto:`.
- `prefers-reduced-motion` disables reveal animations, the count-up, the marquee and
  smooth scrolling.

## Credits

Font: Newsreader by Production Type (SIL Open Font License, see `public/fonts/`).
Tech logos: Simple Icons (CC0).
