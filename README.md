# Shabirnamawatch

An Urdu RTL personal journalist website built with Astro, Tailwind CSS, TypeScript, and Pagefind static search. Features self-hosted Noto Nastaliq Urdu typography, light/dark mode, click-to-load YouTube embeds, static Facebook/TikTok video cards, a Free Courses registration form, SEO metadata, Schema.org JSON-LD, sitemap, and RSS.

## Adding an Article

Create a new `.md` or `.mdx` file inside `src/content/posts/` (for example `src/content/posts/my-new-article.md`):

```markdown
---
title: "تحریر کا عنوان"
description: "سرچ انجن اور کارڈ کے لیے مختصر تعارف۔"
pubDatetime: 2026-12-13T10:00:00Z
modDatetime: 2026-12-14T09:00:00Z
tags:
  - تحقیقی صحافت
  - معیشت
type: article
platform: none
thumbnail: "/images/video-newsroom.jpg"
thumbnailAlt: "تصویر کی وضاحت"
featured: false
draft: false
---

اپنا مکمل اردو مضمون یہاں لکھیں۔
```

- Set `draft: true` to exclude a post from all production listings, tags, archives, RSS, search, and generated routes.

## Adding a Video Post

Create a new `.md` file inside `src/content/posts/` with `type: video` and set `platform` to `"youtube"`, `"facebook"`, or `"tiktok"`:

```markdown
---
title: "ویڈیو رپورٹ کا عنوان"
description: "ویڈیو کا مختصر خلاصہ۔"
pubDatetime: 2026-12-13T12:00:00Z
tags:
  - ویڈیو رپورٹ
type: video
platform: youtube
videoUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
thumbnail: "/images/video-newsroom.jpg"
thumbnailAlt: "ویڈیو تھمب نیل کی تفصیل"
featured: false
draft: false
---

ویڈیو کے اہم نکات اور تحریری تفصیل یہاں شامل کریں۔
```

- **YouTube**: Shows the thumbnail first and loads the `youtube-nocookie.com` iframe only when clicked. If `thumbnail` is omitted, it is automatically derived from the YouTube video ID.
- **Facebook / TikTok**: Renders a lightweight static card with the thumbnail, title, platform icon, date, and an external button (`rel="noopener noreferrer"`), without loading third-party embed scripts.

## Changing the Bio, Site Info, & Form Settings

Edit `astro-paper.config.ts` in the project root:

- `site`: Update `title`, `url` (production domain), `description`, and `author`.
- `journalist`: Update `name`, `role`, `shortBio`, `photo` (replace `public/journalist-photo.jpg`), `whatsapp`, `email`, and `location`.
- `socials`: Update your social profile URLs.
- `biography`: Update `fullProfile`, `timeline`, `achievements`, `awards`, and `mediaAppearances`.
- `courses`: Edit course offerings and syllabi shown on `/courses/`.
- `courseRegistration`: Replace `[FORM_ENDPOINT_URL]` (Web3Forms, Formspree, Google Apps Script, or Firebase endpoint) and `[WHATSAPP_CHANNEL_URL]`.

## Building & Deploying to Cloudflare Pages

### Local Commands

```bash
npm install
npm run dev      # Start local dev server on port 3000
npm run lint     # Run ESLint checks
npm run build    # Type-check (astro check), build static site to dist/, and generate Pagefind index
npm run preview  # Preview the built dist/ folder locally
```

### Deploy via Cloudflare Pages Git Integration

1. Push your repository to GitHub or GitLab.
2. In the Cloudflare Dashboard, go to **Workers & Pages > Create > Pages > Connect to Git**.
3. Configure the build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version** (Environment variable): `NODE_VERSION` = `22`

### Deploy via Wrangler CLI

```bash
npm run build
npx wrangler pages deploy dist --project-name=shabirnamawatch
```
