# Liana Blog - Session Handoff Document

**Date:** December 17, 2026
**Project:** Codesplosion blog (11ty)
**Repository:** https://github.com/liana/liana-blog
**Live Site:** https://codesplosion.com (lianaleahy.com permanently redirects here)
**Status:** ✅ Complete & Deployed

---

## Dec 17, 2026: Testimonials to About, new Engagements page, hero tagline

### Completed

- "What colleagues say" (Track record) moved from the homepage to the About page, under the bio. Markup is `src/_includes/components/track-record.njk`, data is `src/_data/testimonials.json` (moved out of `home.json`).
- Shared section, card, button, build record and quote styles moved from the homepage's inline `<style>` to `src/assets/css/tailwind.css`. Only the hero styles stay inline in `src/index.njk`.
- New Engagements page at `/engagements/` (`src/engagements.njk`) holds the four engagement cards and the Digest case study with the build record. The Engagements menu item links there. Data is `src/_data/engagements.json`.
- Homepage is now: hero, Recent posts, Featured, closing CTA. The CTA is one component (`components/cta.njk`) used by the homepage and Engagements; its label and link live in `site.json` as `cta`.
- Hero tagline added under the headline: "We help teams plan, build and launch responsible AI that works." The hero image column shrank from 26rem to 23rem so the tagline fits on one line on laptops (checked at 1024, 1280 and 1440 px).

### Contextual intent

- The quotes name Liana, which reads as confusing on the Codesplosion homepage. On About they sit next to her bio, where the name makes sense.
- The component is included from Markdown, so every Nunjucks tag in it trims whitespace. A blank line would end the HTML block and render the rest as a code block.
- Tagline wording was settled over many rounds. Rejected: "Codesplosion helps" (the name already appears in the logo and the hero image), "I", "Let us", "Helping", "Offering" (flat), "ethical AI" alone (not strategic enough), "thoughtful AI" (bland), "defensible", "trusted" (too strong), "useful". "Responsible" covers ethics in terms healthcare buyers and boards use, and "that works" echoes the headline's "Let's make it work for you."

### Open loops

- **Next step, approved Dec 17:** move Featured (talks and interviews) from the homepage to the About page. Plan to confirm at session start: place it below "What colleagues say", move `featured` from `home.json` to its own data file, and leave the homepage as hero, Recent posts, CTA.

### Cache-busting fix (shipped)

- The host caches CSS and JS for 30 days (`max-age=2592000`); HTML for 10 minutes. After the design pass moved styles from inline into `styles.css`, returning visitors got new HTML with the old cached stylesheet and the layout broke.
- Fix: `src/_data/build.js` stamps the build time, and the stylesheet and script links carry `?v={{ build.version }}`. Every deploy now forces a fresh fetch. Keep this in place whenever styles move between templates and the stylesheet.

### Design pass (shipped)

- Homepage meta description matches the hero tagline.
- Engagements, Blog and About open the same way: a small label over a `.page-title` heading (Work with me / Engagements, Writing / Blog, About / Liana Leahy), at the same height on the page. `.page-title` is one step larger than section headings (`.home-h2`).
- About uses the same width as the header (`width: max-w-5xl` in its front matter; `layouts/page.njk` defaults to `max-w-4xl` for the other text pages).
- Post cards say "Read more". Featured cards use the post card style.

---

## Dec 16, 2026: Homepage becomes the consultancy landing page

### Executive summary

codesplosion.com now opens on a consultancy homepage for Codesplosion; the blog moved to `/blog/` as supporting proof. The homepage content is data-driven from `src/_data/home.json`.

### Completed

- New homepage (`src/index.njk`): hero with the CODESPLOSION! starburst logo and "The AI explosion is here. / Let's make it work for you.", four engagements (Idea to Launched Product, AI That Pays for Itself, AI Governance Setup, Fractional AI Product Lead), the Digest case study with an animated build record, "What colleagues say" (results paired with recommendations per company), recent posts, featured media, closing CTA.
- Case study post `src/posts/2026-12-16-codesplosion-digest.md` (text from the Pippin draft, EXTRA! illustration as the featured image, resized screenshots).
- Header is responsive (stacks on phones). Nav: Engagements, Blog, About. Resume removed from the menu; `/resume/` forwards to the Google Doc.
- About page: Amazon role moved into the career paragraph as past work.
- Case study reworked into one story: problem, what I built, how I measure success (goals table), the hard question (the code Claude wrote vs. the model the app calls), how I built it (five build steps, then three model steps ending with evals over time). Newsletter pages and build costs removed. Pippin draft and post are in sync: https://pippin.amazon.dev/docs/K3Kh0AsoSpEFzK/case-study-codesplosion-digest

### Open loops

- **Booking link.** The CTA opens an email to info@codesplosion.com. When a calendar link exists, change `cta.href` in `home.json`.
- **Prices.** Engagement cards have an empty `price` field; fill it to show a price.
- **Pages to split later.** Move Track record and Featured to About, and give engagements a Services page, once prices or a process section are added.
- Earlier open loops below (www redirect, placeholder socials, unused images, Search Console) are still open.

### Contextual intent

- No build costs on the site: showing token cost would undercut consulting prices; the build record shows what each step caught instead.
- Case study edits: change Pippin and the post together, and re-read the whole post after any change so nothing repeats and terms are explained before they're used.
- Plain language throughout: buyers don't know AI jargon (PRD, evals, gates); keep copy in their terms.
- Testimonials sit with the company they came from so each result has its own evidence. Dave Barker's quote came from email and is approved for use.
- The logo is a cutout, not a generated asset; three small outline segments were redrawn where the fish bubble, bowl splash and thought bubble overlapped.

---

## Dec 4, 2026: Primary domain moved to codesplosion.com

### Executive summary

codesplosion.com is now the primary domain and serves the site. lianaleahy.com is a 301 redirect to it that keeps the path, so old post links land on the matching page. Both domains have valid Let's Encrypt certificates that DreamHost renews automatically. The site contact email is now info@codesplosion.com, hosted on DreamHost mail.

### Completed

- **Code (pushed to `main`):**
  - `aa1033c`: `site.json` url, `robots.txt` sitemap, `README.md`, and the deploy target in `deploy.yml` all point at codesplosion.com. The deploy now uploads to `/home/lleahy/codesplosion.com/`.
  - `2a74424`: the deploy passes the SFTP password through the `LFTP_PASSWORD` environment variable with `lftp --env-password`, so it is never inlined into the lftp command string.
  - `d0f446f`: contact email changed from hello@lianaleahy.com to info@codesplosion.com in `site.json` and `src/pages/404.md`.
- **DreamHost:**
  - codesplosion.com changed from a redirect to fully hosted (Shared Unlimited, user `lleahy`, directory `/home/lleahy/codesplosion.com`), with a Let's Encrypt certificate added. The hosting wizard installed a default WordPress site there, and the first deploy removed its files (`mirror -e` deletes anything not in `_site`).
  - lianaleahy.com set to **Redirect Domain** (Settings tab → Non-Hosting Options) pointing at https://codesplosion.com. Its certificate kept working after the switch.
  - codesplosion.com mail moved from a stale Google MX record (incomplete setup: no verification or DKIM records) to DreamHost (`mx1`/`mx2.dreamhost.com`), and info@codesplosion.com created.
- **GitHub secrets:** `FTP_PASSWORD` was reset and `FTP_SERVER` was set to `codesplosion.com`. `FTP_USERNAME` is unchanged.

### Open loops

- **Test the contact email.** Send a message to info@codesplosion.com and confirm it arrives. The mail records went live at the end of the session.
- **www vs. bare domain.** codesplosion.com redirects to www.codesplosion.com, while the canonical URLs use the bare domain. To make them match, turn off the www redirect in the DreamHost domain settings.
- **Placeholder socials in `site.json`.** The Instagram, Facebook, and Twitter values are still `yourhandle`/`yourprofile`. Nothing renders them, because `components/social-links.njk` is not included anywhere. Remove or fill them in. The footer LinkedIn link is correct.
- **Unused image files.** `src/assets/images/featured/vibe-coding.png` is an HTML WordPress 404 page saved during the migration, and `vibe-coding.jpg` is unreferenced. The post uses `vibe-coding-new.png`. Both are safe to delete.
- **Search Console (optional).** Add codesplosion.com and run Change of Address from lianaleahy.com.

### Contextual intent

- **Why Redirect Domain and not an `.htaccess` redirect:** it took less effort, and DreamHost kept lianaleahy.com's certificate valid. While codesplosion.com was a redirect-only domain, https on it failed with a self-signed certificate. That's why it was moved to full hosting before the swap.
- **Why `--env-password`:** inlining `$FTP_PASSWORD` into the `lftp -c "..."` string breaks when the password contains characters that lftp or the shell parse specially. Keep the env-var form if the deploy is edited.
- **Deploy auth failure symptom:** `mirror: Login failed: Login incorrect` in the Deploy via SFTP step means the `FTP_PASSWORD` secret is wrong. Update it at https://github.com/liana/liana-blog/settings/secrets/actions. The `!` prefix in Claude Code is not interactive, so `gh secret set` from there stores an empty value. Run it in a real terminal or use the web page.

---

## Jun 14, 2026

### ✅ What Was Completed This Session (Jun 14, 2026)

#### UI Cleanup
- ✅ Removed social links from bottom of individual blog posts (`src/_includes/layouts/post.njk`)
  - Removed `{% include "components/social-links.njk" %}` from post footer
  - Simplified post footer to just the "← Back to all posts" link
- ✅ Added LinkedIn link to site footer (`src/_includes/components/footer.njk`)
  - Added `https://www.linkedin.com/in/lleahy/` below the copyright line on every page

#### Deployment
- ✅ All changes committed and pushed to GitHub (commits: `5827102`, `2eddcdd`)
- ✅ Resume link commit from previous session (`2b72a53`) also pushed this session

---

### ✅ What Was Completed Previously (Jan 3, 2026)

#### Content & Link Updates
- ✅ Updated Scott Hanselman podcast link in Featured section from Changelog to Hanselminutes
  - Old: `https://changelog.com/jsparty/203`
  - New: `https://hanselminutes.com/833/from-broadway-to-engineering-to-product-with-liana-leahy`
  - Updated label from "Podcast - Changelog" to "Podcast - Hanselminutes"
- ✅ Fixed vibe coding featured image (replaced broken PNG with new JPG from abouther.com)
- ✅ About page already condensed to single paragraph (from previous session)

#### Bug Fixes
- ✅ Fixed post ordering throughout site (newest to oldest)
  - **Problem:** Posts were displaying oldest-first (Putting It Together first, Agentic Repository last)
  - **Root cause:** `.eleventy.js` already sorts posts newest-first (`b.date - a.date`), but templates were reversing it again
  - **Fix:** Removed `| reverse` filter from `src/index.njk` line 77
  - **Fix:** Removed `reverse: true` from `src/blog.njk` pagination settings
  - **Result:** Posts now correctly display newest-first (Agentic Repository → Putting It Together)

#### Deployment Status
- ✅ All changes committed and pushed to GitHub
- ✅ GitHub Actions deployment to DreamHost working correctly
- ✅ Site live at https://lianaleahy.com

---

## 📂 Project Structure

```
liana-blog/
├── .github/workflows/deploy.yml    # GitHub Actions SFTP deployment (using lftp)
├── src/
│   ├── _data/
│   │   └── site.json              # Site metadata (resume link updated)
│   ├── _includes/
│   │   ├── layouts/
│   │   │   ├── base.njk           # Base HTML layout
│   │   │   ├── post.njk           # Blog post template
│   │   │   └── page.njk           # Static page template
│   │   ├── components/
│   │   │   ├── header.njk         # Navigation
│   │   │   ├── footer.njk         # Copyright footer
│   │   │   └── post-card.njk      # Blog post cards
│   │   └── partials/
│   ├── posts/                      # 8 blog posts (newest to oldest)
│   │   ├── 2025-12-17-the-agentic-repository.md
│   │   ├── 2025-07-28-design-thoughtful-solutions.md
│   │   ├── 2025-04-13-vibe-coding-why-ai-still-needs-a-pilot.md
│   │   ├── 2025-03-17-use-a-state-machine-to-write-better-ai-prompts.md
│   │   ├── 2025-01-29-ai-is-a-goldfish.md
│   │   ├── 2025-01-27-what-makes-ai-product-management-different.md
│   │   ├── 2025-01-24-separating-business-logic-from-llms.md
│   │   └── 2025-01-01-putting-it-together.md
│   ├── pages/
│   │   ├── about.md               # Single paragraph career summary + 3 photos
│   │   └── 404.md
│   ├── assets/
│   │   └── images/
│   │       ├── hero-background.webp
│   │       ├── featured-media/     # 4 featured items
│   │       ├── about/              # 3 theater photos
│   │       └── featured/           # Blog post featured images
│   ├── index.njk                   # Homepage
│   ├── blog.njk                    # Blog listing
│   ├── feed.njk                    # RSS feed
│   └── sitemap.njk
├── .eleventy.js                    # Eleventy config (posts sorted newest-first)
├── tailwind.config.js
└── package.json
```

---

## 🎨 Design System

### Color Palette (tailwind.config.js)
```javascript
brand: {
  bg: '#3f5762',        // Dark blue-gray background
  'bg-dark': '#2d3f47', // Darker blue-gray (header/footer)
  cream: '#F9F6DE',     // Cream/off-white for tags
  blue: '#4FC3F7',      // Light blue for headings
  teal: '#00d084',      // Teal accent
}
```

---

## 🔑 Key Technologies

- **Static Site Generator:** Eleventy (11ty) v3.1.2
- **Styling:** Tailwind CSS v3.4.19
- **Templating:** Nunjucks (.njk)
- **Content:** Markdown with frontmatter
- **Date Handling:** Luxon
- **Deployment:** GitHub Actions → DreamHost SFTP (using lftp)

---

## 📝 Blog Posts (8 Total - Newest to Oldest)

1. **The Agentic Repository** (Dec 17, 2025) - Software Development
2. **Design Thoughtful Solutions** (Jul 28, 2025) - Product Management
3. **Vibe Coding: Why AI Still Needs a Pilot** (Apr 13, 2025) - Product Management + Software Development
4. **Use a State Machine to Write Better AI Prompts** (Mar 17, 2025) - Software Development
5. **AI is a Goldfish** (Jan 29, 2025) - Product Management
6. **What Makes AI Product Management Different** (Jan 27, 2025) - Product Management
7. **Separating Business Logic from LLMs** (Jan 24, 2025) - Software Development
8. **Putting it Together** (Jan 1, 2025) - Product Management

---

## 🚀 Deployment

### GitHub Repository
- **URL:** https://github.com/liana/liana-blog
- **Branch:** main
- **Auto-deployment:** GitHub Actions on push to main

### Deployment Configuration
- **Method:** SFTP via lftp (after trying 6 different approaches)
- **Server:** iad1-shared-b7-19.dreamhost.com
- **Path:** `/home/lleahy/lianaleahy.com/`
- **Live Site:** https://lianaleahy.com
- **Secrets:** FTP_SERVER, FTP_USERNAME, FTP_PASSWORD

### Deployment Workflow (.github/workflows/deploy.yml)
```yaml
- name: Deploy via SFTP
  run: |
    lftp -c "
    set sftp:auto-confirm yes;
    set ssl:verify-certificate no;
    open -u ${{ secrets.FTP_USERNAME }},$FTP_PASSWORD sftp://${{ secrets.FTP_SERVER }};
    mirror -R -e -v _site/ /home/lleahy/lianaleahy.com/;
    bye
    "
```

---

## 💻 Development Workflow

### Local Development
```bash
cd /Users/lianaleahy/Documents/Claude/liana-blog
npm run dev
# Server runs at http://localhost:8080/
```

### Build Commands
```bash
npm run dev              # Dev server with live reload
npm run build            # Production build to _site/
npm run clean            # Remove _site/ directory
npm run build:eleventy   # Build Eleventy only
npm run build:tailwind   # Build Tailwind CSS only
```

### Git Workflow
```bash
git status              # Check for changes
git add .               # Stage all changes
git commit -m "message" # Commit with descriptive message
git push origin main    # Push to GitHub (triggers deployment)
```

---

## 🛠️ Technical Details

### Custom Eleventy Filters (.eleventy.js)
```javascript
readableDate      // Formats dates (DD MMM YYYY)
htmlDateString    // ISO date format for datetime attributes
excerpt           // Generates excerpts from post content
readingTime       // Calculates reading time
currentYear       // Returns current year for copyright
```

### Collections Configuration
```javascript
eleventyConfig.addCollection("posts", function(collectionApi) {
  return collectionApi.getFilteredByGlob("src/posts/*.md")
    .sort((a, b) => b.date - a.date);  // Newest first
});
```

**IMPORTANT:** Posts collection is already sorted newest-first. Do NOT add `| reverse` filters in templates or `reverse: true` in pagination settings, as this will reverse the already-correct order.

---

## 🔄 How to Resume Work

1. **Navigate to project:**
   ```bash
   cd /Users/lianaleahy/Documents/Claude/liana-blog
   ```

2. **Check current state:**
   ```bash
   git status
   git log --oneline -10
   ```

3. **Start dev server:**
   ```bash
   npm run dev
   ```

4. **View site:** http://localhost:8080/

5. **When ready to deploy:**
   - Commit and push changes
   - GitHub Actions automatically deploys to lianaleahy.com

---

## 📚 Important Files Reference

### Must-Know Files
- **`.eleventy.js`** - Core config, collections (posts sorted newest-first), filters
- **`src/_data/site.json`** - Site title, description, navigation, resume link
- **`tailwind.config.js`** - Brand colors, typography
- **`src/_includes/layouts/base.njk`** - Base HTML for all pages
- **`src/index.njk`** - Homepage structure
- **`src/blog.njk`** - Blog listing with pagination
- **`src/pages/about.md`** - About page content (single paragraph)
- **`.github/workflows/deploy.yml`** - SFTP deployment workflow

---

## 🐛 Known Issues & Solutions

### Post Ordering (FIXED)
**Problem:** Posts were displaying oldest-first instead of newest-first

**Root Cause:** Collections already sorted newest-first in `.eleventy.js`, but templates were reversing the order with `| reverse` filters

**Solution:**
- Removed `| reverse` from `src/index.njk`
- Removed `reverse: true` from `src/blog.njk`

**Remember:** The posts collection is sorted newest-first by default. Never add reverse filters.

### Deployment to DreamHost
**Challenge:** Tried 6 different deployment methods before finding one that works

**Working Solution:** lftp with SFTP protocol
- Avoid special characters in passwords (had to change `!` to `1`)
- Test locally before debugging in CI
- lftp is the most reliable for DreamHost shared hosting

---

## 📊 Recent Session Summary (Jan 3, 2026)

### What Changed
1. Updated Hanselminutes podcast link in Featured section
2. Fixed post ordering bug (removed reverse filters)
3. Replaced vibe coding featured image
4. Verified About page condensed paragraph from previous session

### Git Commits This Session
- "Replace vibe coding featured image"
- "Remove WordPress migration blog post"
- "Add featured image for WordPress migration post"
- "Fix post ordering to show newest first"
- "Update Scott Hanselman podcast link to Hanselminutes"

---

## 🎯 Future Tasks

### Pending Changes (Next Session)
- [x] Remove social links from bottom of individual blog posts
- [x] Add LinkedIn link to footer: https://www.linkedin.com/in/lleahy/

### Content Management
- [ ] Add new blog posts as written (create .md files in src/posts/)
- [ ] Update About page when career changes
- [ ] Refresh featured media items as needed
- [ ] Update resume link in site.json when resume changes

### Optional Enhancements
- [ ] Add search functionality
- [ ] Add newsletter signup
- [ ] Implement comments system
- [ ] Add analytics

---

## 💡 Quick Reference Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build

# Git
git status              # Check for uncommitted changes
git add .               # Stage all changes
git commit -m "message" # Commit with message
git push origin main    # Push and trigger deployment

# Server Management
pkill -f "eleventy --serve"   # Stop Eleventy server
lsof -ti:8080 | xargs kill    # Kill anything on port 8080
```

---

## ✅ Session Completion Checklist

- [x] All changes committed to git
- [x] All changes pushed to GitHub
- [x] HANDOFF.md updated with current status
- [x] Deployment successful
- [x] No uncommitted changes in working tree
- [x] Site live and working at lianaleahy.com

---

## 🎓 Key Learnings

### From Migration Journey
1. **Test deployment locally first** - Saves hours of CI debugging
2. **Special characters in passwords cause issues** - Use alphanumeric only for automation
3. **Old tools sometimes work best** - lftp from 2001 was more reliable than modern actions
4. **Default sorting matters** - Always check if data is pre-sorted before adding filters
5. **User feedback is essential** - Content tone and style preferences matter

### Technical Insights
- Eleventy collections can be pre-sorted in config
- Reversing a reversed list is a common bug
- DreamHost SFTP users don't support SSH keys
- lftp is the most reliable for shared hosting deployment

---

## 🔐 Important Notes

### Credentials
- All sensitive info stored in GitHub Secrets
- Password changed from `!c4nh4zDreamHost` to `1c4nh4zWebsite` (no special chars)
- Never commit credentials to repository

### Site Status
- ✅ All pages render correctly
- ✅ All images load properly
- ✅ Navigation works
- ✅ Blog posts in correct order (newest first)
- ✅ Homepage matches preferences
- ✅ About page polished and concise
- ✅ Deployment automated and working
- ✅ Live site accessible at lianaleahy.com

---

**Last Updated:** June 14, 2026
**Developer:** Liana Leahy
**AI Assistant:** Claude Sonnet 4.6
**Status:** ✅ Complete & Live
**Next Focus:** Content updates and new blog posts as needed
