# The HRS Brief

**Human Rights Society, NUJS — Kolkata**

A publication platform for student writing on human rights themes.

---

## Deploying (Choose One)

### Option A: Netlify (Easiest — Recommended)

1. Go to [app.netlify.com](https://app.netlify.com)
2. Sign up / log in with GitHub or email
3. Click **"Add new site"** > **"Deploy manually"**
4. Drag and drop the **`dist`** folder from this zip onto the upload area
5. Your site is live instantly at a `.netlify.app` URL
6. (Optional) Go to **Site settings > Domain management** to add a custom domain

To update the site later, just rebuild and re-drag the `dist` folder, or connect a GitHub repo for automatic deploys.

### Option B: GitHub Pages

1. Create a new GitHub repository (e.g., `hrs-brief`)
2. Push the contents of the **`dist`** folder to the `main` branch
3. Go to **Settings > Pages** in the repo
4. Set Source to **"Deploy from a branch"**, select `main`, root `/`
5. Your site will be live at `https://<username>.github.io/hrs-brief/`

### Option C: Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import the full project folder (not just `dist`) as a new project
3. Vercel auto-detects Vite and builds it for you
4. Live in seconds

---

## Adding Content

### Adding a New Article

Open `src/App.jsx` and add an object to the `POSTS` array:

```js
{
  id: "my-new-post",                    // URL-safe unique ID
  title: "Title of the Article",
  subtitle: "A short description",
  date: "2026-05-01",                   // YYYY-MM-DD
  author: "hrs",                        // Must match a key in AUTHORS
  tags: ["Constitutional Law", "India"],
  readTime: "8 min",
  featured: false,                      // Set true for one post only
  sample: false,                        // Remove or set false for real posts
  content: `
Your article content here.

## Section Headings Use Double Hashes

Regular paragraphs are just text. Use *asterisks* for italics.
  `,
},
```

### Adding a New Guide

Add an object to the `GUIDES` array:

```js
{
  id: "my-guide",
  title: "Guide Title",
  subtitle: "Short description",
  icon: "04",                           // Sequential number
  content: `
Guide content here. Same formatting as articles.

## Sections work the same way
  `,
},
```

### Adding a New Author

Add a key to the `AUTHORS` object:

```js
mridul: {
  name: "Mridul Anand",
  role: "Convenor, HRS",
  initials: "MA",
  color: "#b44d12",
},
```

Then use `author: "mridul"` in any post.

### Rebuilding After Changes

After editing `src/App.jsx`, rebuild:

```bash
npm run build
```

Then re-deploy the `dist` folder.

---

## Development

```bash
npm install      # First time only
npm run dev      # Local dev server at http://localhost:5173
npm run build    # Production build to dist/
npm run preview  # Preview the production build locally
```

---

## Project Structure

```
hrs-blog/
  index.html          # Entry point
  vite.config.js      # Build config
  package.json
  src/
    main.jsx          # React mount
    App.jsx           # Everything: config, posts, guides, components
  dist/               # Built output (deploy this folder)
```
