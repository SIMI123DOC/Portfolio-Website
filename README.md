# Simi | React Portfolio (Basic)

A simple, beginner-friendly React conversion of the original HTML/CSS/JS portfolio.
Built with plain React + CSS only — no backend, no database, no Tailwind.

## Folder Structure

```
src/
 ├── components/
 │    ├── Navbar.jsx
 │    ├── Home.jsx
 │    ├── About.jsx
 │    ├── Skills.jsx
 │    ├── Projects.jsx
 │    ├── ProjectCard.jsx   (reusable card used by Projects.jsx)
 │    ├── Contact.jsx
 │    └── Footer.jsx
 ├── assets/
 │    └── profile.jpg
 ├── App.jsx
 ├── App.css
 └── index.js
public/
 └── resume.pdf   (placeholder — replace with your real resume)
```

## Run Locally

1. Install dependencies:
   ```
   npm install
   ```
2. Start the development server:
   ```
   npm start
   ```
   This opens the app at `http://localhost:5173` (Vite's dev server, aliased to `npm start`).

3. Build for production:
   ```
   npm run build
   ```
   Output goes to the `dist/` folder.

## Notes

- Replace `public/resume.pdf` with your actual resume file (keep the same filename, or update the `href` in `Home.jsx`).
- Update the GitHub/LinkedIn/email links in `Home.jsx` and project `githubLink` values in `Projects.jsx` with your real URLs.
- All styling lives in one file, `src/App.css`, organized by section with comments.

## Deploy

### GitHub Pages
1. `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "homepage": "https://<your-username>.github.io/<repo-name>",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. `npm run deploy`

### Vercel
1. Push this project to a GitHub repo.
2. Import the repo at vercel.com → New Project.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.
