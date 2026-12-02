# React Glassmorphism Portfolio

Single-page, responsive portfolio (Home, About, Projects, Skills, Contact) built with React + Vite.

## Customise
- Edit your details, projects and skills in `src/data.js`
- Change colours in `:root` inside `src/index.css`

## Run locally
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages
1. Create a GitHub repo and set `base` in `vite.config.js` to `'/<your-repo-name>/'`
   (use `'/'` if the repo is named `<username>.github.io`).
2. Push the code to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push.
   Your site will be live at `https://<username>.github.io/<repo>/`.
