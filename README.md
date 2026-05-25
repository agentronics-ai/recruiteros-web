# RecruiterOS Marketing Site

AI recruiting platform marketing site. Built with [Eleventy 3](https://www.11ty.dev/) +
TypeScript config + [lightningcss](https://lightningcss.dev/) for CSS bundling.

## Stack

- **Eleventy 3** (Nunjucks templates)
- **TypeScript** Eleventy config (`eleventy.config.ts`, run via `tsx`)
- **lightningcss** for CSS bundling/minification
- **Static** output to `_site/` — deploys to Render as a static site

## Develop

```bash
npm install
npm run dev      # serves at http://localhost:8766
npm run build    # outputs to _site/
npm run clean
```

## Structure

```
src/
  _css/                CSS design system (tokens, reset, typography, layout, components)
  _data/site.json      All site copy/content
  _includes/           layout.njk, header.njk, footer.njk
  index.njk            Home
  how-it-works.njk     Architecture / how the platform works
  desktop-app.njk      Desktop conversation-listener app page
  case-studies.njk     Case studies
  pricing.njk          Pricing / pilot
  styles.css           CSS entry (imports from _css/)
```

## Product positioning

RecruiterOS turns recruiter conversations, candidate profiles, and client hiring
documents into structured hiring intelligence and rule-based candidate rankings.

- **Web app** — system of record. Recruiters upload documents, manage candidates,
  see ranked shortlists.
- **Desktop app** — listens to recruiter conversations in real time, detects
  missing intake info, and prompts the recruiter to ask the right question so the
  system of record stays complete without manual upload.

## Design system

Modern SaaS: Inter, indigo/violet primary, soft gradients, rounded cards.
Tokens live in `src/_css/tokens.css`.
