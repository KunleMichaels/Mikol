# Mikol — project context

Software consultancy site for **Michael Kunle Kolawole**, trading as **Mikol**.
Purpose: a professional web presence that also serves as proof-of-trading for a
Tide business bank account application, and to win consulting clients.

## Owner / business

- Sole director of a UK limited company (software / IT consultancy, SIC 62020).
- Based in London; contract + consulting work, remote-friendly.
- Positioning: senior fullstack / fintech / developer-experience consultant.

## Stack & structure

- **React + Vite**, single-page static site. No backend.
- All editable content (brand, email, services, stack, process, terminal text)
  lives in **`src/config.js`** — change it there, not in the components.
- Components in `src/components/`: Nav, Hero, Terminal, Services, Stack,
  Approach, Contact, Footer. Styling in `src/styles.css`. Scroll reveals via
  `src/useReveal.js`.
- Signature element: a terminal "boot sequence" in the hero (see Terminal.jsx).

## Deploy

- Auto-deploys to **GitHub Pages** via `.github/workflows/deploy.yml` on every
  push to `main`. After a one-time setup, shipping = `git push`.
- The workflow sets the Vite `base` path to `/<repo-name>/` automatically, so
  asset paths resolve on a project page. `vite.config.js` reads `VITE_BASE`.
- `public/.nojekyll` stops GitHub stripping Vite output.
- Full instructions in `DEPLOY.md`. One-time setup: push repo, then
  Settings → Pages → Source → GitHub Actions.

## Brand identity — the "Àṣẹ" mark

- Àṣẹ = the Yoruba life-force, the power to make intention real (the builder's
  creed). The logo is an indigo-blue **M** with a **brass-gold spiral** coiled
  at its centre. Yoruba indigo-and-gold, deliberately not generic tech-blue.
- Palette: indigo gradient `#1E2C7E → #111A4D`, signal-blue `#4C93FF`,
  brass gold `#F5B841`. Site dark base `#0B0E14`.
- Assets in `public/`: `logo-mark.svg` (primary), `logo-lockup.svg` and
  `logo-lockup-light.svg` (mark + wordmark, dark/light), `favicon.svg` + `.ico`
  + PNGs (16–512), `apple-touch-icon.png`, `site.webmanifest`.
- **Important:** the favicon spiral was tuned to stay legible (open coil, not a
  blob) down to 16px. If you edit the mark, re-check it at 16/20/32px before
  shipping — don't let the spiral centre close up.

## Open items / TODO

- [ ] Set a real email in `src/config.js` (currently `hello@mikol.co.uk`
      placeholder — appears in the config only).
- [ ] Confirm "Mikol" is free at Companies House **and** as a domain before
      committing the name to the incorporation.
- [ ] If a custom domain (e.g. mikol.co.uk) is added, switch the Pages base
      path back to `/` — see DEPLOY.md.
- [ ] Possible next work: an About section with owner background; a contact
      form; pushing the indigo/gold palette deeper into the site to match the
      logo; a baked-PNG lockup for contexts without the Space Grotesk font.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/  (also writes dist/404.html)
npm run preview  # preview the production build
```
