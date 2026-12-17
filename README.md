# Codesplosion

Consultancy site and blog at codesplosion.com. Built with Eleventy and Tailwind CSS, auto-deployed to DreamHost via GitHub Actions.

## Quick Start

```bash
npm install
npm run hooks   # once per clone: installs the pre-commit secret check
npm run dev
```

Site runs at http://localhost:8080/

## Production Build

```bash
npm run build
```

Output in `_site/`.

## Design

White palette with deep forest green (`#1B4332`) as the accent color. Header shows "Codesplosion" in Fredoka font with nav items (Blog, About, Resume) spaced to the right. Active page gets a green underline. Hover animates the underline in.

Brand colors in `tailwind.config.js`:
- `brand-green`: #1B4332 (primary accent)
- `brand-green-light`: #2D6A4F (hover state)

## Homepage

The homepage is the consultancy landing page; the blog lives at `/blog/` as thought-leadership proof.

Page copy lives in data files; the templates only render it:

- `src/_data/home.json` (homepage, `src/index.njk`): `hero` (two-line headline, each array item one line that never wraps, plus a one-line `tagline`) and `stuck` (the "Sound familiar?" section: four buyer situations, in the same order as the Engagements cards, each naming the engagement it links to on `/engagements/`; `offer` must match an engagement `name` exactly, because the link anchor is its slug)
- `src/_data/featured.json` (About page, via `components/featured.njk`): talks and interviews, below the testimonials
- `src/_data/engagements.json` (Engagements page, `src/engagements.njk`): `offers` (name, promise, deliverables, and an empty `price` slot that renders when filled) and `caseStudy` (the Digest summary, screenshot and the build record `ledger` with its closing line)
- `src/_data/testimonials.json` (About page, via `components/track-record.njk`): one row per past company, each with its recommendation quotes
- `src/_data/site.json`: `cta`, the intro-call button label and link (the Calendly booking page, opened in a new tab) and `utm`, the tags Calendly records with each booking; each button adds its own `utm_content` (hero, home-closing, engagements-closing; the case study post uses case-study), shared by the hero and `components/cta.njk`

The hero logo is `src/assets/images/hero-logo.png`; the hero background matches its paper tone (`#F9F3E5`).

`/resume/` forwards to the Google Doc in `site.json` (`resumeUrl`); it is not in the menu.

## Writing Posts

Create a Markdown file in `src/posts/`:

```markdown
---
layout: layouts/post.njk
title: "Your Post Title"
date: 2026-01-15
categories:
  - AI Strategy
featured_image: /assets/images/featured/your-image.jpg
excerpt: "Brief description for SEO and social sharing"
---

Content here...
```

## Structure

```
src/
├── _data/site.json        # Title, navigation, social links
├── _includes/
│   ├── layouts/           # base, post, page
│   └── components/        # header, footer, post-card, cta, track-record
├── posts/                 # Blog posts (Markdown)
├── pages/                 # Static pages (About)
├── assets/css/            # Tailwind source
├── index.njk              # Homepage
├── engagements.njk        # Engagements page
└── blog.njk               # Blog listing with pagination
```

## Configuration

- **Site metadata & nav:** `src/_data/site.json`
- **Colors & typography:** `tailwind.config.js`
- **Nav hover animation:** `src/assets/css/tailwind.css` (`.nav-link` class)

## Deployment

Pushes to `main` trigger GitHub Actions which builds and deploys via FTP.

Required secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`

## Secrets

Passwords, keys and private notes never go in git. They live in GitHub Secrets or in `private/`, which is gitignored and holds the session handoff (`private/HANDOFF.md`). The pre-commit hook refuses blocked paths (`.env`, keys, credentials files, `private/`), known key formats and password values. The deploy runs the same check on every tracked file before it builds. Rules: `scripts/secrets-rules.js`; tests: `npm test`; full check: `npm run check:secrets`.
