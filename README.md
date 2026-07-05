# Mikol — Software Consultancy

A single-page consultancy site built with React + Vite.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

The static site is output to `dist/` — drag that folder onto
[Netlify Drop](https://app.netlify.com/drop), or deploy it with
Cloudflare Pages, Vercel, or GitHub Pages.

## Editing content

Almost everything — brand name, email, services, tech stack, process
steps, and the terminal boot text — lives in **`src/config.js`**.
Change it there and the whole site updates. No need to touch the
components for routine edits.

**Before going live:** set a real email in `src/config.js` (the
`email` field), currently a placeholder.

## Structure

```
src/
  config.js            all editable content
  App.jsx              page assembly
  styles.css           all styling
  useReveal.js         scroll-reveal hook
  components/
    Nav, Hero, Terminal, Services,
    Stack, Approach, Contact, Footer
```
