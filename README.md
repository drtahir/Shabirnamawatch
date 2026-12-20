# Shabir Naama Watch

An Urdu RTL news portal built with Astro, Tailwind CSS, TypeScript, Pagefind static search, and **Sveltia CMS** (mobile-friendly, Decap CMS compatible) at `/admin`. The site remains 100% static and deploys directly to Cloudflare Pages.

## Managing Content with Sveltia CMS (`/admin`)

The admin panel lives at `/admin/` and is powered by `public/admin/index.html` and `public/admin/config.yml`. It works smoothly on both desktop and mobile browsers, supports RTL Urdu editing, and commits directly to your GitHub repository.

### 1. How to Log In

1. Complete the one-time GitHub OAuth app and OAuth proxy setup described below.
2. Open `https://YOUR-DOMAIN/admin/` in your browser (or mobile phone).
3. Tap **Sign In with GitHub** and authorize the app.
4. Once signed in, you will see all Urdu-labeled collections in the sidebar:
   - **خبریں اور مضامین** (Posts)
   - **ویڈیوز** (Videos)
   - **تصویری گیلری** (Gallery)
   - **صفحات** (About, Contact, Privacy, Terms, Advertise)
   - **مصنفین** (Authors)
   - **ترتیبات** (Settings: `site.json`, `menu.json`, `homepage.json`, `rates.json`)

### 2. How to Add, Edit, or Delete a Post

- **Add**: Open **خبریں اور مضامین** → tap **نیا** / **New** → fill in title, description, publish date, section, tags, author, cover image (uploads go to `public/uploads/`), and body → toggle **ڈرافٹ** off when ready → tap **Publish**.
- **Edit**: Tap any existing post, make changes, update **تاریخِ تجدید** (`updatedDate`) if desired, and tap **Publish**.
- **Delete**: Open the post and tap **Delete** (in the menu/header). This removes the Markdown file from GitHub and triggers a rebuild.

### 3. How to Change the Logo, Favicon, Colors, Socials & AdSense IDs

Open **ترتیبات → ویب سائٹ کی ترتیبات (`site.json`)**:

- **Logo & Favicon**: Upload your logo/favicon image (saved under `public/uploads/`). Clear the logo field to fall back to the built-in geometric mark.
- **Colors**: Pick Primary, Accent (light & dark), Background, Text, Border, and Ticker colors. They are injected automatically as CSS variables across the entire site.
- **Socials & Contact**: Edit email, WhatsApp number, location, footer copyright text, and social profile links.
- **AdSense IDs**: Paste only your `publisherId` (`ca-pub-...`) and numeric slot IDs (`headerSlotId`, `sidebarSlotId`, `inArticleSlotId`). Leave blank to keep clean zero-CLS empty placeholders.

### 4. How to Edit the Menu

Open **ترتیبات → مینو اور شعبہ جات (`menu.json`)**:

- Reorder, add, edit, or delete sections.
- Toggle **مین مینو میں دکھائیں** (`inMainMenu`) to show a section in the sticky top bar (`true`) or inside the **"مزید"** dropdown (`false`).
- Manage sub-categories (`subCategories`) and matching tags (`matchTags`) for automatic section archive mapping.

To control the **breaking ticker**, **hero story**, and **homepage section block order**, open **ترتیبات → ہوم پیج کی ترتیبات (`homepage.json`)**.

### 5. How to Update Gold, Fuel & Currency Rates

Open **ترتیبات → ریٹس اور نرخنامہ (`rates.json`)**:

- Update `lastUpdated` (YYYY-MM-DD), `sourceNote`, gold prices (24K/22K per tola & 10g), petrol/diesel per liter, and currency PKR rates.
- Saving triggers a static rebuild that updates both the sidebar rates widget and currency converter immediately.

---

## GitHub OAuth & Proxy Setup (Required One-Time Setup)

Because Sveltia CMS runs purely in the browser on a static site, GitHub requires a tiny OAuth proxy to exchange the login code for an access token.

### Step 1: Create a GitHub OAuth App

1. Go to **GitHub → Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Fill in:
   - **Application name**: `Shabir Naama Watch CMS`
   - **Homepage URL**: `https://YOUR-DOMAIN`
   - **Authorization callback URL**: `https://YOUR-OAUTH-PROXY-URL/callback`
3. Generate and copy the **Client ID** and **Client Secret**.

### Step 2: Deploy an OAuth Proxy (Free on Cloudflare Workers)

Use a free Cloudflare Worker OAuth proxy (for example [`sveltia-cms-auth`](https://github.com/sveltia/sveltia-cms-auth) deployed to Cloudflare Workers). The proxy needs:

- **`GITHUB_CLIENT_ID`**: Your GitHub OAuth App Client ID
- **`GITHUB_CLIENT_SECRET`**: Your GitHub OAuth App Client Secret (stored as a Worker secret)
- **`ALLOWED_DOMAINS`**: Your site domain (e.g., `YOUR-DOMAIN`) so no unauthorized site can use your proxy
- **Callback route**: `https://YOUR-OAUTH-PROXY-URL/callback` matching the GitHub OAuth App exactly

### Step 3: Update Placeholders in `public/admin/config.yml`

Replace the two placeholders at the top of `public/admin/config.yml`:

```yaml
backend:
  name: github
  repo: "USERNAME/REPO"            # e.g. shabir/shabirnamawatch
  branch: main
  base_url: "https://YOUR-OAUTH-PROXY-URL"
```

Commit and push to `main`. Cloudflare Pages will redeploy automatically.

---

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
2. In the Cloudflare Dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Configure the build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version** (Environment variable): `NODE_VERSION` = `22`

> **Tip**: Every save inside Sveltia CMS (`/admin`) commits directly to your `main` branch on GitHub, and Cloudflare Pages automatically rebuilds and publishes the updated static site in about 1 minute.

### Deploy via Wrangler CLI

```bash
npm run build
npx wrangler pages deploy dist --project-name=shabirnamawatch
```
