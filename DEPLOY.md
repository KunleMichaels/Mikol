# Deploying Mikol to GitHub Pages

This project auto-deploys to GitHub Pages on every push to `main`.
After a **one-time setup**, your only command to ship changes is:

```bash
git add . && git commit -m "update" && git push
```

The GitHub Actions workflow builds the site and publishes it for you.

---

## One-time setup

### 1. Create the repo and push

```bash
cd mikol-react
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Use whatever `<repo-name>` you like (e.g. `mikol`). The workflow reads
the repo name automatically — you don't hardcode it anywhere.

### 2. Turn on Pages (once)

1. On GitHub, go to your repo → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.

That's it. The push from step 1 will have already triggered a build;
once it finishes (watch the **Actions** tab), your site is live at:

```
https://<your-username>.github.io/<repo-name>/
```

---

## After that: shipping changes

Edit content (mostly `src/config.js`), then:

```bash
git add . && git commit -m "describe change" && git push
```

Wait ~1 minute for the Actions run to finish, and the live site updates.
You can watch progress under the repo's **Actions** tab, or trigger a
deploy manually from there with **Run workflow**.

---

## Using a custom domain (e.g. mikol.co.uk)

If you point a domain at the site later:

1. Repo → **Settings → Pages → Custom domain**, enter your domain, save.
2. Add the DNS records GitHub shows you at your domain registrar.
3. With a custom domain the site serves from the root, so change the
   build script in `package.json` back to a root base — set
   `VITE_BASE` to `/` (or just remove the `/<repo-name>/` prefix by
   deleting the `VITE_BASE=...` part of the workflow's build step).

---

## Local development (unchanged)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

Locally the base path stays `/`, so everything works without any
GitHub-specific config.
